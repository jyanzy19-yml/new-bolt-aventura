#!/usr/bin/env python3
"""Auditoria objetiva de assets de arte (P0-C). Só stdlib + Pillow + numpy.

Uso:
  python3 scripts/audit_assets.py                 # relatório + exit 1 se houver ERRO
  python3 scripts/audit_assets.py --json out.json
  python3 scripts/audit_assets.py --fix-black-box [--backup-dir DIR]   # remove a "caixa preta" opaca dos sprites

Checagens:
  ERRO  dimensões diferentes das declaradas no manifest
  ERRO  sprite com "caixa preta": região quase-preta, opaca, ligada à borda transparente do quadro
        (acontece quando a arte é exportada sem recorte de fundo; o changelog dizia "RGBA limpo" mas não estava)
  ERRO  PNG de sprite sem canal alfa
  AVISO parallax: costura esquerda/direita visível (diferença média de cor entre a 1ª e a última coluna)
  AVISO parallax mid: topo opaco (sem fade) ou quase nenhuma transparência
  INFO  cor média/dominante, fração transparente, % de pixels brancos puros
Não faz afirmações sobre desempenho nem Android.
"""
import argparse, json, os, shutil, sys
from collections import deque
import numpy as np
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
BLACK_MAX = 12          # canal máximo para considerar "preto de fundo"
BOX_MIN_FRAC = 0.10     # área mínima (fração do quadro) da região preta ligada à transparência para contar como caixa
SEAM_WARN = 28.0        # diferença média (0-255) entre colunas das pontas de um parallax


def load_manifest():
    with open(os.path.join(ROOT, 'assets', 'manifest.json'), encoding='utf-8') as f:
        return json.load(f)


def iter_manifest_images(m):
    for group in ('core', 'cutscenes'):
        for it in m.get(group, []):
            if it.get('type') == 'image':
                yield it
    for wid, lst in (m.get('worlds') or {}).items():
        for it in lst:
            if it.get('type') == 'image':
                yield it
    for st_id, lst in (m.get('stageBundles') or {}).items():
        for it in lst:
            if it.get('type') == 'image':
                yield it
    for sid, it in (m.get('skins') or {}).items():
        if it.get('type') == 'image':
            yield it


def frame_layout(item_id, size):
    """(colunas, linhas) dos sprites conhecidos; None se não for folha de quadros."""
    W, H = size
    if item_id.startswith('bolt_skin_') and W == 768 and H == 1408:
        return 8, 11
    if item_id.startswith('boss_') and W == 3072 and H == 192:
        return 16, 1
    if item_id == 'enemies_w4_medieval' and W == 1536 and H == 576:
        return 16, 6
    if item_id == 'w4_medieval_npcs_anim' and W == 512 and H == 640:
        return 8, 10
    if (item_id.startswith('df_anim_w4_') or item_id == 'w4_nine_landmarks_anim') and W == 768 and H == 768:
        return 8, 8
    if item_id == 'enemies_w4_biome_extra' and W == 1536 and H == 384:
        return 16, 4
    if item_id in ('enemies_w4_expansion', 'enemies_w4_expansion2') and W == 1536 and H == 384:
        return 16, 4
    if item_id == 'world_fragments_anim' and W == 512 and H == 512:
        return 8, 8
    if item_id in ('w4_props_ceiling', 'w4_props_furniture', 'w4_props_ruins') and W == 512 and H == 128:
        return 4, 1
    if item_id == 'w4_props_wall' and W == 384 and H == 256:
        return 3, 2
    if item_id in ('w4_mechanisms_sheet', 'w4_medieval_props_sheet') and W == 512 and H == 256:
        return 4, 2
    if item_id == 'w4_gothic_props_anim' and W == 512 and H == 384:
        return 8, 6
    if item_id in ('w4_merchant_anim', 'w4_relic_chest_anim') and W == 512 and H == 64:
        return 8, 1
    if item_id == 'w4_shop_stall_anim' and W == 1280 and H == 128:
        return 8, 1
    if item_id.startswith('enemies_extra_') and W == 1536 and H == 288:
        return 16, 3
    if item_id.startswith('enemies_') and W == 1536 and H == 480:
        return 16, 5
    if item_id == 'interactables_sheet' and W == 384 and H == 64:
        return 6, 1
    if item_id == 'world_decor_sheet' and W == 1120 and H == 48:
        return 28, 1
    if item_id == 'interactables_anim' and W == 384 and H == 384:
        return 6, 6
    if item_id == 'entities_world_anim' and W == 1056 and H == 768:
        return 11, 6
    if item_id == 'world_decor_anim' and W == 1120 and H == 192:
        return 28, 4
    if item_id == 'world_props_anim' and W == 1344 and H == 320:
        return 21, 4
    if item_id == 'special_platforms' and W == 512 and H == 384:
        return 8, 6
    if item_id == 'hazards_and_doors' and W == 384 and H == 256:
        return 6, 4
    if item_id == 'weapons_and_projectiles' and W == 384 and H == 384:
        return 6, 6
    if item_id == 'ambient_npcs_and_fauna' and W == 384 and H == 384:
        return 6, 6
    if item_id == 'particles_and_vfx' and W == 384 and H == 256:
        return 6, 4
    # Qualquer outra folha de sprite: audita a imagem inteira como um único quadro (rc46: world-props.png tinha 27% de
    # caixa preta opaca e passava despercebida por não ter layout conhecido).
    return 1, 1


def box_regions(rgba, cols, rows):
    """Por quadro: máscara da região 'caixa preta' (opaca, quase preta, conectada à transparência/borda)."""
    H, W = rgba.shape[:2]
    fw, fh = W // cols, H // rows
    out = []
    for r in range(rows):
        for c in range(cols):
            fr = rgba[r * fh:(r + 1) * fh, c * fw:(c + 1) * fw]
            a = fr[:, :, 3]
            dark = (a >= 250) & (fr[:, :, :3].max(axis=2) <= BLACK_MAX)
            transp = a < 10
            seen = np.zeros(dark.shape, bool)
            dq = deque()
            h, w = dark.shape
            # sementes: pixel escuro opaco adjacente (4-vizinhança) a transparência ou à borda do quadro
            pad = np.pad(transp, 1, constant_values=True)
            adj = pad[:-2, 1:-1] | pad[2:, 1:-1] | pad[1:-1, :-2] | pad[1:-1, 2:]
            for y, x in zip(*np.nonzero(dark & adj)):
                seen[y, x] = True
                dq.append((y, x))
            while dq:
                y, x = dq.popleft()
                for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                    if 0 <= ny < h and 0 <= nx < w and dark[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True
                        dq.append((ny, nx))
            out.append(((r, c, fw, fh), seen, seen.sum() / float(h * w)))
    return out


def audit_item(item, problems, rows, fix=False, backup=None):
    path = os.path.join(ROOT, item['src'].lstrip('./'))
    iid = item['id']
    if not os.path.exists(path):
        problems.append(('ERRO', iid, f"arquivo ausente: {item['src']}"))
        return
    im = Image.open(path)
    size = im.size
    declared = (item.get('width'), item.get('height'))
    if all(declared) and declared != size:
        problems.append(('ERRO', iid, f"dimensão {size[0]}x{size[1]} != manifest {declared[0]}x{declared[1]}"))
    rgba = np.array(im.convert('RGBA'))
    a = rgba[:, :, 3]
    transp = float((a < 10).mean())
    white = float(((rgba[:, :, :3].min(axis=2) >= 250) & (a > 0)).mean())
    row = {'id': iid, 'size': f'{size[0]}x{size[1]}', 'mode': im.mode, 'transparent%': round(transp * 100, 1),
           'white%': round(white * 100, 2), 'mean_rgb': [int(v) for v in rgba[:, :, :3][a > 10].mean(axis=0)] if (a > 10).any() else None}
    kind = 'sprite' if item['src'].find('/sprites/') >= 0 else 'bg' if '/backgrounds/' in item['src'] else 'other'
    row['kind'] = kind

    if kind == 'sprite':
        if im.mode != 'RGBA':
            problems.append(('ERRO', iid, f'sprite sem canal alfa (modo {im.mode})'))
        lay = frame_layout(iid, size)
        if lay:
            regs = box_regions(rgba, *lay)
            boxed = [(rc, m, fr) for rc, m, fr in regs if fr >= BOX_MIN_FRAC]
            row['boxed_frames'] = f'{len(boxed)}/{len(regs)}'
            if boxed:
                worst = max(fr for _, _, fr in boxed)
                problems.append(('ERRO', iid, f'"caixa preta" opaca em {len(boxed)}/{len(regs)} quadros (até {worst*100:.0f}% do quadro)'))
                if fix:
                    if backup:
                        os.makedirs(os.path.join(backup, os.path.dirname(item['src'].lstrip('./'))), exist_ok=True)
                        shutil.copy2(path, os.path.join(backup, item['src'].lstrip('./')))
                    for (r, c, fw, fh), m, _ in boxed:
                        sub = rgba[r * fh:(r + 1) * fh, c * fw:(c + 1) * fw]
                        sub[m] = (0, 0, 0, 0)
                    Image.fromarray(rgba, 'RGBA').save(path, optimize=True)
                    row['fixed'] = True
    elif kind == 'bg':
        left, right = rgba[:, 0, :3].astype(int), rgba[:, -1, :3].astype(int)
        la, ra = a[:, 0] > 10, a[:, -1] > 10
        both = la & ra
        seam = float(np.abs(left[both] - right[both]).mean()) if both.any() else 0.0
        row['seam'] = round(seam, 1)
        is_mid = iid.startswith('mid_')
        if seam > SEAM_WARN:
            problems.append(('AVISO', iid, f'costura de parallax visível (diferença média {seam:.0f}/255 entre pontas)'))
        if is_mid:
            top_opaque = float((a[: max(1, size[1] // 20)] > 200).mean())
            row['top_opaque%'] = round(top_opaque * 100, 1)
            if top_opaque > 0.9:
                problems.append(('AVISO', iid, 'camada mid com topo opaco (sem fade) pode cobrir o fundo'))
            if transp < 0.02:
                problems.append(('AVISO', iid, 'camada mid sem transparência (tapa totalmente o bg)'))
        else:
            if transp > 0.2:
                problems.append(('AVISO', iid, f'fundo distante com {transp*100:.0f}% transparente'))
    rows.append(row)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--json')
    ap.add_argument('--fix-black-box', action='store_true')
    ap.add_argument('--backup-dir')
    args = ap.parse_args()
    m = load_manifest()
    problems, rows = [], []
    seen = set()
    for item in iter_manifest_images(m):
        if item['id'] in seen:
            continue
        seen.add(item['id'])
        audit_item(item, problems, rows, fix=args.fix_black_box, backup=args.backup_dir)
    # arquivos de imagem no disco que o manifest não referencia
    declared = {os.path.normpath(os.path.join(ROOT, it['src'].lstrip('./'))) for it in iter_manifest_images(m)}
    for base, _, files in os.walk(os.path.join(ROOT, 'assets')):
        for fn in files:
            if fn.lower().endswith(('.png', '.jpg', '.webp')):
                p = os.path.normpath(os.path.join(base, fn))
                if p not in declared:
                    problems.append(('AVISO', os.path.relpath(p, ROOT), 'imagem não referenciada no manifest.json'))
    errs = [p for p in problems if p[0] == 'ERRO']
    print(f'Auditados {len(rows)} imagens do manifest.')
    for lvl, who, msg in sorted(problems, key=lambda p: (p[0] != 'ERRO', p[1])):
        print(f'  {lvl:5} {who}: {msg}')
    if args.json:
        with open(args.json, 'w', encoding='utf-8') as f:
            json.dump({'rows': rows, 'problems': problems}, f, indent=2, ensure_ascii=False)
    if args.fix_black_box:
        print('Modo --fix-black-box aplicado; rode novamente sem a flag para confirmar 0 erros.')
        return 0
    print(f'\n{len(errs)} erro(s), {len(problems) - len(errs)} aviso(s).')
    return 1 if errs else 0


if __name__ == '__main__':
    sys.exit(main())

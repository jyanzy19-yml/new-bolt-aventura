// Dados puros do Hub Central (Ecos dos Sete Universos). Ficam em `config` para que gameplay e levels os compartilhem sem violar o DAG.

export const ECOS_HUB_LEVEL_ID = 'ECOS-HUB';

export const ECOS_HUB_SECTORS = Object.freeze([
  { id: 'plaza',       name: 'Praça Central',             xStart: 0,    xEnd: 460,  landmarkCol: 0, landmarkRow: 0, desc: 'Estrutura circular com os 7 símbolos dimensionais reagindo aos fragmentos recuperados.' },
  { id: 'portals',     name: 'Câmara dos Sete Portais',   xStart: 460,  xEnd: 940,  landmarkCol: 0, landmarkRow: 0, desc: 'Sete portais com arquiteturas exclusivas de cada universo e o Obelisco da Eternidade.' },
  { id: 'workshop',    name: 'Oficina de Lira',           xStart: 940,  xEnd: 1380, landmarkCol: 1, landmarkRow: 0, desc: 'Bancada de madeira, lâmpadas âmbar, Mini-B0 e registros que se restauram com a campanha.' },
  { id: 'museum',      name: 'Museu dos Sete Universos',  xStart: 1380, xEnd: 1800, landmarkCol: 2, landmarkRow: 0, desc: 'Vitrines físicas, astrolábio e registros dos Cronistas sem revelar spoilers antecipados.' },
  { id: 'market',      name: 'Mercado Dimensional',       xStart: 1800, xEnd: 2220, landmarkCol: 1, landmarkRow: 1, desc: 'Comerciantes dos 7 universos vendendo cosméticos e decorações (sem vantagens de combate).' },
  { id: 'observatory', name: 'Observatório da Aurora',    xStart: 2220, xEnd: 2620, landmarkCol: 3, landmarkRow: 0, desc: 'Telescópio mecânico, mapa holográfico e constelações reativas aos fragmentos.' },
  { id: 'garden',      name: 'Jardim da Reconstrução',    xStart: 2620, xEnd: 2940, landmarkCol: 0, landmarkRow: 1, desc: 'Árvores luminosas, fontes e espécies neutras/raras vivas florescendo após o Colapso.' },
  { id: 'training',    name: 'Área de Treinamento',       xStart: 2940, xEnd: 3200, landmarkCol: 2, landmarkRow: 1, desc: 'Alvos de teste de armas, molas e plataformas para praticar sem alterar a física de BOLT.' }
]);

export const WFS_URL = "https://geonode-cam.marketsis.com.ar/geoserver/wfs";

export const WFS_LAYER_GROUPS = [
  {
    id: "agosto",
    label: "Verificadas · 28 agosto 2026",
    candidates: [
      "geonode:supletorios_28agosto",
      "geonode:supletorios_28agosto_22172",
      "geonode:supletorios-28agosto"
    ]
  },
  {
    id: "octubre",
    label: "Verificadas · octubre 2026",
    candidates: [
      "geonode:supletorios_secano_oct",
      "geonode:supletorios_secano_oct_22172",
      "geonode:supletorios-secano-oct",
      "geonode:supletorios_secano_octubre"
    ]
  }
];

export const PROJECT_STATS = Object.freeze({
  total: 628,
  validada: 230,
  revision: 398,
  supletorio: 222,
  titulo: 406,
  sinDato: 0,
  superficieHa: 1908934.00,
  avancePct: 36.6
});

export const DEPARTMENT_NAMES = Object.freeze({
  "06": "Luján de Cuyo",
  "17": "San Rafael",
  "18": "General Alvear",
  "19": "Malargüe"
});

export const COLORS = Object.freeze({
  supletorio: "#d97706",
  titulo: "#2563eb",
  sinDato: "#64748b",
  outline: "#102a2e",
  highlight: "#ef4444"
});
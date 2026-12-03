import type { Resource } from "./domain";

const entries: Pick<
  Resource,
  "id" | "name" | "description" | "region" | "kind" | "url"
>[] = [
  {
    id: "official-ceav",
    name: "Centros de Atención Integral a Víctimas · CEAV",
    description:
      "Consulta las sedes que orientan a personas víctimas de delitos federales o violaciones a sus derechos humanos. Pueden orientarte hacia la instancia competente.",
    region: "Nacional",
    kind: "Atención a víctimas",
    url: "https://www.gob.mx/ceav/articulos/centros-de-atencion-integral?idiom=es",
  },
  {
    id: "official-ceavem",
    name: "Unidades de Atención a Víctimas · CEAVEM",
    description:
      "Consulta las sedes que brindan orientación jurídica y apoyo psicosocial a víctimas de delitos, incluidas personas que viven violencia familiar, física o sexual.",
    region: "Estado de México",
    kind: "Violencia familiar, física o sexual",
    url: "https://ceavem.edomex.gob.mx/ubicacion-unidades-primer-contacto",
  },
  {
    id: "official-fgj-cdmx",
    name: "Centros de Atención a Víctimas · Fiscalía CDMX",
    description:
      "Consulta los centros especializados para personas afectadas por violencia familiar, violencia sexual y otros delitos. El directorio indica qué centro atiende cada situación.",
    region: "Ciudad de México",
    kind: "Violencia familiar o sexual",
    url: "https://fgjcdmx.gob.mx/micrositios/coordinacion-general-de-atencion-victimas",
  },
  {
    id: "official-dif",
    name: "Procuraduría Federal de Protección · Sistema Nacional DIF",
    description:
      "Protección y orientación para niñas, niños y adolescentes ante maltrato, abuso, negligencia u otras vulneraciones de sus derechos. Coordina con las procuradurías locales.",
    region: "Nacional",
    kind: "Violencia contra menores",
    url: "https://www.gob.mx/difnacional/estructuras/procuraduria-federal-de-proteccion-de-ninas-ninos-y-adolescentes",
  },
  {
    id: "official-cacem",
    name: "Centro de Atención para la Convivencia Escolar Mexiquense",
    description:
      "Recibe y canaliza solicitudes y reportes sobre acoso y otras formas de violencia escolar. Su página indica cómo contactar al centro en Toluca.",
    region: "Estado de México",
    kind: "Violencia escolar",
    url: "https://conebi.edomex.gob.mx/cacem",
  },
  {
    id: "official-cibernetica",
    name: "Policía Cibernética del Estado de México",
    description:
      "Consulta el contacto oficial para recibir orientación sobre ciberacoso, amenazas en línea y otras agresiones digitales.",
    region: "Estado de México",
    kind: "Violencia digital",
    url: "https://sseguridad.edomex.gob.mx/ciberseguridad",
  },
  {
    id: "official-profedet",
    name: "Procuraduría Federal de la Defensa del Trabajo · PROFEDET",
    description:
      "Orientación laboral gratuita ante acoso, hostigamiento o discriminación en el trabajo. Consulta la atención telefónica y el acceso al directorio de oficinas.",
    region: "Nacional",
    kind: "Violencia laboral",
    url: "https://www.gob.mx/profedet/articulos/atencion-telefonica-241560?idiom=es",
  },
  {
    id: "official-conapred",
    name: "Consejo Nacional para Prevenir la Discriminación · Conapred",
    description:
      "Orientación jurídica y recepción de quejas por discriminación, por ejemplo por discapacidad, origen, orientación sexual o identidad de género.",
    region: "Nacional",
    kind: "Discriminación",
    url: "https://www.conapred.gob.mx/quejas/quejas-y-orientacion",
  },
  {
    id: "official-inapam",
    name: "Asesoría jurídica para personas adultas mayores · INAPAM",
    description:
      "Orientación jurídica para personas adultas mayores ante maltrato, abandono, abuso económico o conflictos familiares.",
    region: "Nacional",
    kind: "Maltrato a personas mayores",
    url: "https://www.gob.mx/inapam/articulos/prevencion-del-maltrato-hacia-las-personas-adultas-mayores",
  },
];

export const officialSupportResources: Resource[] = entries.map((entry) => ({
  ...entry,
  phone: "",
  verified_at: null,
  published: true,
}));

export const supportKeywords = new Map([
  [
    "official-ceav",
    "violencia de pareja violencia psicológica amenazas hombres agresión maltrato",
  ],
  [
    "official-ceavem",
    "violencia de pareja violencia doméstica violencia psicológica hombres agresión",
  ],
  [
    "official-fgj-cdmx",
    "violencia de pareja violencia doméstica abuso agresión",
  ],
  [
    "official-dif",
    "maltrato infantil violencia infantil abuso infantil protección de menores",
  ],
  ["official-cacem", "acoso escolar bullying hostigamiento escolar"],
  ["official-cibernetica", "acoso digital acoso en redes ciberacoso"],
  ["official-profedet", "acoso laboral hostigamiento laboral mobbing"],
  [
    "official-conapred",
    "LGBT LGBT+ LGBTQ discriminación discapacidad diversidad",
  ],
  [
    "official-inapam",
    "violencia contra adultos mayores maltrato a adultos mayores",
  ],
]);

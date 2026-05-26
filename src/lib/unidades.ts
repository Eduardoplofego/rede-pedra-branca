export type Cidade =
  | "Ibiraçu"
  | "Fundão"
  | "Aracruz"
  | "Serra"
  | "Vitória";

export type Bandeira = "Ipiranga" | "BR Distribuidora";

export type Unidade = {
  slug: string;
  nome: string;
  razaoSocial: string;
  cnpj: string;
  cidade: Cidade;
  bandeira: Bandeira;
  endereco?: string;
  telefone?: string;
  horario?: string;
  servicos?: string[];
  coords: [number, number];
  // Short link do Google Maps apontando pra ficha do estabelecimento (maps.app.goo.gl/...).
  // Quando preenchido, o botão "Maps" abre esta página em vez de gerar rota direta pelas coords.
  googleMaps?: string;
};

export const UNIDADES: Unidade[] = [
  {
    slug: "pedra-branca-i-ibiracu",
    nome: "Posto Pedra Branca I",
    razaoSocial: "Posto Pedra Branca Ltda",
    cnpj: "27.446.806/0001-64",
    cidade: "Ibiraçu",
    bandeira: "Ipiranga",
    coords: [-19.81484234559053, -40.365954417246684],
    googleMaps: "https://maps.app.goo.gl/XYs1UxJ4ZyuqRnU27",
  },
  {
    slug: "pedra-branca-ii-ibiracu",
    nome: "Posto Pedra Branca II",
    razaoSocial: "Posto Pedra Branca II Ltda",
    cnpj: "10.275.707/0001-64",
    cidade: "Ibiraçu",
    bandeira: "Ipiranga",
    coords: [-19.816521022942577, -40.36802360357213],
    googleMaps: "https://maps.app.goo.gl/78ADRu2g2TNhqCBb8",
  },
  {
    slug: "pedra-branca-iii-ibiracu",
    nome: "Posto Pedra Branca III",
    razaoSocial: "Posto Pedra Branca III Ltda",
    cnpj: "23.036.853/0001-89",
    cidade: "Ibiraçu",
    bandeira: "BR Distribuidora",
    coords: [-19.839526645406874, -40.36144608845125],
    googleMaps: "https://maps.app.goo.gl/NxHrEri8tUruMFC39",
  },
  {
    slug: "pedra-branca-iv-fundao",
    nome: "Posto Pedra Branca IV",
    razaoSocial: "Posto Pedra Branca IV Ltda",
    cnpj: "24.080.175/0001-14",
    cidade: "Fundão",
    bandeira: "BR Distribuidora",
    coords: [-19.928566926640276, -40.402927487318124],
    googleMaps: "https://maps.app.goo.gl/eU5Qot4ddo77dC297",
  },
  {
    slug: "auto-posto-fundao",
    nome: "Auto Posto Fundão",
    razaoSocial: "Auto Posto Fundão Ltda",
    cnpj: "05.382.597/0001-08",
    cidade: "Fundão",
    bandeira: "Ipiranga",
    coords: [-19.93279269043407, -40.40551068305787],
    googleMaps: "https://maps.app.goo.gl/u4WzYbAbNi11BzL17",
  },
  {
    slug: "vila-nova-aracruz",
    nome: "Posto Vila Nova",
    razaoSocial: "Posto Vila Nova Ltda",
    cnpj: "34.387.666/0001-66",
    cidade: "Aracruz",
    bandeira: "BR Distribuidora",
    coords: [-19.809344621219793, -40.27371906786026],
    googleMaps: "https://maps.app.goo.gl/N9413M7mPNH4QNq78",
  },
  {
    slug: "sao-sebastiao-serra",
    nome: "Posto São Sebastião",
    razaoSocial: "Posto São Sebastião Ltda",
    cnpj: "46.758.170/0001-30",
    cidade: "Serra",
    bandeira: "BR Distribuidora",
    coords: [-20.194312315936344, -40.225301110881034],
    googleMaps: "https://maps.app.goo.gl/rSGwBC71aB5cg1SVA",
  },
  {
    slug: "lagoa-juara-serra",
    nome: "Posto Lagoa Juara",
    razaoSocial: "Posto Lagoa Juara Ltda",
    cnpj: "65.775.998/0001-41",
    cidade: "Serra",
    bandeira: "BR Distribuidora",
    coords: [-20.151174, -40.19896],
    // TODO: unidade em construção — adicionar googleMaps quando inaugurar
  },
  {
    slug: "porto-vitoria",
    nome: "Posto Porto",
    razaoSocial: "Posto Porto Ltda",
    cnpj: "28.761.038/0001-04",
    cidade: "Vitória",
    bandeira: "BR Distribuidora",
    coords: [-20.32144384204689, -40.34321054535591],
    googleMaps: "https://maps.app.goo.gl/aUjT5jAxUyyTi79J8",
  },
];

export const CIDADES: Cidade[] = [
  "Ibiraçu",
  "Fundão",
  "Aracruz",
  "Serra",
  "Vitória",
];

export const TRANSPORTADORA = {
  nome: "PD Transportes",
  razaoSocial: "PD Transportes Ltda",
  cnpj: "17.261.064/0001-49",
};

export const STATS = {
  unidades: UNIDADES.length,
  cidades: CIDADES.length,
  fundacao: 1988,
};

// Retorna o melhor link do Google Maps pra unidade.
// Preferência: short link da ficha do estabelecimento (mostra nome, fotos, reviews).
// Fallback: rota gerada pelas coords (abre direto na navegação).
export function googleMapsUrl(unidade: Unidade): string {
  if (unidade.googleMaps) return unidade.googleMaps;
  const [lat, lng] = unidade.coords;
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

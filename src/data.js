export const CTRY = {
  GN: {
    name: 'Guinée', flag: '🇬🇳', cur: 'GNF', sym: 'GNF',
    utils: [
      { id: 'EDG', name: 'EDG', sub: 'Électricité de Guinée', icon: '⚡', ppd: true, pod: true }
    ],
    pays: [
      { id: 'om_gn', n: 'Orange Money', s: 'OM', c: '#FF6200' },
      { id: 'mtn_gn', n: 'MTN MoMo', s: 'MTN', c: '#FFCB05' },
    ],
    quick: [100000, 200000, 500000, 1000000, 2000000],
  },
  SN: {
    name: 'Sénégal', flag: '🇸🇳', cur: 'XOF', sym: 'FCFA',
    utils: [
      { id: 'SENELEC', name: 'SENELEC', sub: "Sénégalaise de l'Énergie Électrique", icon: '⚡', ppd: true, pod: true },
      { id: 'SDE', name: 'SDE', sub: 'Sénégalaise des Eaux', icon: '💧', ppd: false, pod: true },
      { id: 'ONAS', name: 'ONAS', sub: 'Office National de l\'Assainissement', icon: '🔵', ppd: false, pod: true },
    ],
    pays: [
      { id: 'om_sn', n: 'Orange Money', s: 'OM', c: '#FF6200' },
      { id: 'wave', n: 'Wave', s: 'WV', c: '#1A56FF' },
      { id: 'free', n: 'Free Money', s: 'FM', c: '#CC0000' },
      { id: 'expresso', n: 'Expresso Cash', s: 'EC', c: '#009933' },
      { id: 'cb', n: 'Carte bancaire', s: 'CB', c: '#1F6FEB' },
    ],
    quick: [1000, 2000, 5000, 10000, 25000, 50000],
  },
  CI: {
    name: "Côte d'Ivoire", flag: '🇨🇮', cur: 'XOF', sym: 'FCFA',
    utils: [
      { id: 'CIE', name: 'CIE', sub: "Compagnie Ivoirienne d'Électricité", icon: '⚡', ppd: true, pod: true },
      { id: 'SODECI', name: 'SODECI', sub: "Société de Distribution d'Eau CI", icon: '💧', ppd: false, pod: true },
    ],
    pays: [
      { id: 'om_ci', n: 'Orange Money', s: 'OM', c: '#FF6200' },
      { id: 'mtn_ci', n: 'MTN MoMo', s: 'MTN', c: '#FFCB05' },
      { id: 'wave_ci', n: 'Wave', s: 'WV', c: '#1A56FF' },
      { id: 'moov', n: 'Moov Money', s: 'MV', c: '#0066CC' },
      { id: 'cb', n: 'Carte bancaire', s: 'CB', c: '#1F6FEB' },
    ],
    quick: [1000, 2000, 5000, 10000, 25000, 50000],
  },
};

export const MOCK_INVOICES = {
  SENELEC: { SN: { cli: 'Thierno Baldé', contract: 'SN-33-40821', period: 'Déc 2025', kwh: 187, amt: 47500, due: '25/01/2026' } },
  SDE:     { SN: { cli: 'Aissatou Barry', contract: 'SD-12-09342', period: 'Déc 2025', m3: 14, amt: 18200, due: '20/01/2026' } },
  ONAS:    { SN: { cli: 'Rokhaya Ndoye', contract: 'ON-44-22187', period: 'Déc 2025', amt: 6800, due: '31/01/2026' } },
  CIE:     { CI: { cli: 'Kouamé Assi', contract: 'CI-21-66710', period: 'Déc 2025', kwh: 240, amt: 32000, due: '28/01/2026' } },
  SODECI:  { CI: { cli: 'Marie Gueu', contract: 'SO-08-44125', period: 'Déc 2025', m3: 22, amt: 14500, due: '22/01/2026' } },
  EDG:     { GN: { cli: 'Ibrahim Soumah', contract: 'GN-07-18843', period: 'Déc 2025', kwh: 310, amt: 620000, due: '30/01/2026' } },
};

export const TXNS = [
  { id: 'WP-2601-001', co: 'SN', util: 'SENELEC', type: 'Prépayé',  amt: 25000,   st: 'success', pay: 'wave',   cli: 'Moussa Diallo',   ts: '17/01 14:32', code: '4892 7341 0023 6571 89' },
  { id: 'WP-2601-002', co: 'CI', util: 'CIE',     type: 'Prépayé',  amt: 15000,   st: 'success', pay: 'mtn_ci', cli: 'Adjoua Koné',     ts: '17/01 14:28', code: '3712 8900 5543 1028 45' },
  { id: 'WP-2601-003', co: 'GN', util: 'EDG',     type: 'Prépayé',  amt: 450000,  st: 'success', pay: 'om_gn',  cli: 'Alpha Bah',        ts: '17/01 14:15', code: '9023 4512 7890 3344 12' },
  { id: 'WP-2601-004', co: 'SN', util: 'SDE',     type: 'Postpayé', amt: 12300,   st: 'failed',  pay: 'om_sn',  cli: 'Fatou Seck',       ts: '17/01 14:03', code: null },
  { id: 'WP-2601-005', co: 'CI', util: 'SODECI',  type: 'Postpayé', amt: 8750,    st: 'success', pay: 'wave_ci',cli: 'Yves Kouassi',    ts: '17/01 13:55', code: null },
  { id: 'WP-2601-006', co: 'SN', util: 'SENELEC', type: 'Postpayé', amt: 47500,   st: 'success', pay: 'cb',     cli: 'Cheikh Ndiaye',   ts: '17/01 13:42', code: null },
  { id: 'WP-2601-007', co: 'GN', util: 'EDG',     type: 'Prépayé',  amt: 800000,  st: 'success', pay: 'mtn_gn', cli: 'Mariama Camara',  ts: '17/01 13:30', code: '1234 5678 9012 3456 78' },
  { id: 'WP-2601-008', co: 'CI', util: 'CIE',     type: 'Prépayé',  amt: 20000,   st: 'pending', pay: 'om_ci',  cli: 'Tanoh Bédié',     ts: '17/01 13:18', code: null },
  { id: 'WP-2601-009', co: 'SN', util: 'SENELEC', type: 'Postpayé', amt: 63800,   st: 'success', pay: 'wave',   cli: 'Ibou Sarr',        ts: '17/01 13:05', code: null },
  { id: 'WP-2601-010', co: 'GN', util: 'EDG',     type: 'Postpayé', amt: 1200000, st: 'success', pay: 'om_gn',  cli: 'Kadiatou Diallo', ts: '17/01 12:48', code: null },
  { id: 'WP-2601-011', co: 'SN', util: 'ONAS',    type: 'Postpayé', amt: 6800,    st: 'success', pay: 'free',   cli: 'Ndèye Fall',       ts: '17/01 12:30', code: null },
  { id: 'WP-2601-012', co: 'CI', util: 'CIE',     type: 'Prépayé',  amt: 35000,   st: 'success', pay: 'moov',   cli: 'Brou Effi',        ts: '17/01 12:10', code: '5566 7788 9900 1122 34' },
];

export const WEEKLY_DATA = [
  { d: 'Lun', v: 18.4 }, { d: 'Mar', v: 22.1 }, { d: 'Mer', v: 19.8 },
  { d: 'Jeu', v: 25.3 }, { d: 'Ven', v: 28.7 }, { d: 'Sam', v: 15.2 }, { d: 'Dim', v: 12.8 },
];

export const AGENTS = [
  { init: 'OD', name: 'Orange Distrib SN',    role: 'Partenaire · Sénégal',       txns: '1 243', vol: '18.4M FCFA',  st: 'success' },
  { init: 'MT', name: 'MTN Network CI',        role: "Partenaire · Côte d'Ivoire", txns: '876',   vol: '12.1M FCFA',  st: 'success' },
  { init: 'AG', name: 'Alpha G. Distribution', role: 'POS · Conakry, Guinée',      txns: '334',   vol: '5.2B GNF',    st: 'success' },
  { init: 'FS', name: 'Fatou Services SN',     role: 'POS · Dakar, Sénégal',       txns: '218',   vol: '4.8M FCFA',   st: 'success' },
  { init: 'KA', name: 'Kouassi Distribution',  role: "POS · Abidjan, CI",          txns: '196',   vol: '3.1M FCFA',   st: 'pending' },
  { init: 'MB', name: 'Mamadou Bah POS',       role: 'POS · Kindia, Guinée',       txns: '112',   vol: '890M GNF',    st: 'success' },
];

export const fmtN = (n, co) => {
  const sym = CTRY[co]?.sym || 'FCFA';
  return new Intl.NumberFormat('fr-FR').format(Math.round(n)) + ' ' + sym;
};

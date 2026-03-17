import React, { useState } from 'react';
import { TXNS, CTRY, fmtN } from './data';
import { Badge, Card, CardHeader, Btn, SectionHeader } from './components';
import s from './History.module.css';

const FILTERS = [
  { k: 'all',     l: 'Toutes' },
  { k: 'success', l: 'Succès' },
  { k: 'failed',  l: 'Échecs' },
  { k: 'pending', l: 'En cours' },
];

export default function History({ co }) {
  const [filter, setFilter]   = useState('all');
  const [coFilter, setCoFilter] = useState('all');
  const [search, setSearch]   = useState('');

  const filtered = TXNS.filter(t => {
    if (filter !== 'all' && t.st !== filter) return false;
    if (coFilter !== 'all' && t.co !== coFilter) return false;
    if (search && !t.cli.toLowerCase().includes(search.toLowerCase()) &&
        !t.id.toLowerCase().includes(search.toLowerCase()) &&
        !t.util.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const counts = {
    all:     TXNS.length,
    success: TXNS.filter(t => t.st === 'success').length,
    failed:  TXNS.filter(t => t.st === 'failed').length,
    pending: TXNS.filter(t => t.st === 'pending').length,
  };

  const totalVol = filtered.filter(t => t.st === 'success').reduce((a, t) => a + t.amt, 0);

  return (
    <div className={s.wrap}>
      <SectionHeader
        title="Historique des transactions"
        sub="Toutes opérations multi-pays · Conservation 7 ans · Export CSV/PDF"
      />

      <div className={s.statsRow}>
        {[
          { l: 'Transactions affichées', v: filtered.length },
          { l: 'Volume succès', v: new Intl.NumberFormat('fr-FR').format(Math.round(totalVol)) },
          { l: 'Taux de succès', v: filtered.length ? Math.round((filtered.filter(t => t.st === 'success').length / filtered.length) * 100) + '%' : '—' },
        ].map((s2, i) => (
          <div key={i} className={s.stat}>
            <div className={s.statVal}>{s2.v}</div>
            <div className={s.statLbl}>{s2.l}</div>
          </div>
        ))}
        <Btn ghost sm style={{ marginLeft: 'auto', alignSelf: 'center' }}>↓ Exporter CSV</Btn>
      </div>

      <div className={s.toolbar}>
        <div className={s.filterRow}>
          {FILTERS.map(f => (
            <button
              key={f.k}
              className={`${s.filterBtn} ${filter === f.k ? s.filterOn : ''}`}
              onClick={() => setFilter(f.k)}
            >
              {f.l} ({counts[f.k]})
            </button>
          ))}
        </div>
        <div className={s.filterRow}>
          {[['all', 'Tous pays'], ...Object.entries(CTRY).map(([k, c]) => [k, c.flag + ' ' + c.name])].map(([k, l]) => (
            <button
              key={k}
              className={`${s.filterBtn} ${coFilter === k ? s.filterOn : ''}`}
              onClick={() => setCoFilter(k)}
            >
              {l}
            </button>
          ))}
          <input
            className={s.searchInput}
            placeholder="Rechercher client, réf, service…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <Card>
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                {['Référence', 'Pays', 'Client', 'Service', 'Type', 'Montant', 'Mode paiement', 'Statut', 'Date/Heure'].map(c => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className={s.empty}>Aucune transaction ne correspond aux filtres</td>
                </tr>
              ) : (
                filtered.map((t, i) => (
                  <tr key={i}>
                    <td className={s.mono}>{t.id}</td>
                    <td className={s.flag}>{CTRY[t.co].flag} {t.co}</td>
                    <td className={s.hi}>{t.cli}</td>
                    <td className={s.util}>{t.util}</td>
                    <td><span className={s.type}>{t.type}</span></td>
                    <td className={s.amt}>{fmtN(t.amt, t.co)}</td>
                    <td className={s.mut}>{t.pay.replace('_' + t.co.toLowerCase(), '').toUpperCase()}</td>
                    <td><Badge st={t.st} /></td>
                    <td className={s.mut}>{t.ts}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {filtered.some(t => t.code) && (
        <Card style={{ marginTop: 14 }}>
          <CardHeader>Codes prépayés générés</CardHeader>
          <div className={s.codesWrap}>
            {filtered.filter(t => t.code).map((t, i) => (
              <div key={i} className={s.codeRow}>
                <span className={s.codeId}>{t.id}</span>
                <span className={s.codeMono}>{t.code}</span>
                <span className={s.codeCli}>{t.cli}</span>
                <Badge st={t.st} />
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { CTRY, TXNS, WEEKLY_DATA, fmtN } from './data';
import { Badge, Card, CardHeader, Btn } from './components';
import s from './Dashboard.module.css';

const CTRY_SPLIT = [
  { name: 'Guinée',          pct: 45, c: '#00C896' },
  { name: 'Sénégal',         pct: 35, c: '#3B9EFF' },
  { name: "Côte d'Ivoire",   pct: 20, c: '#F59E0B' },
];

const KPI_DATA = {
  GN: { txns: 89,  vol: 84500000,  rate: '98.7', dist: 34 },
  SN: { txns: 112, vol: 9200000,   rate: '98.1', dist: 28 },
  CI: { txns: 64,  vol: 6100000,   rate: '97.9', dist: 19 },
};

export default function Dashboard({ co, setView }) {
  const cd = CTRY[co];
  const kpi = KPI_DATA[co];
  const txns = TXNS.filter(t => t.co === co).slice(0, 5);

  return (
    <div className={s.wrap}>
      <div className={s.kpiGrid}>
        {[
          { lbl: "Transactions aujourd'hui", val: kpi.txns, sub: '+12% vs hier', up: true },
          { lbl: 'Volume total', val: fmtN(kpi.vol, co), sub: 'Aujourd\'hui', up: null },
          { lbl: 'Taux de succès', val: kpi.rate + '%', sub: '+0.4 pts', up: true },
          { lbl: 'Distributeurs actifs', val: kpi.dist, sub: '/ réseau actif', up: null },
        ].map((k, i) => (
          <div key={i} className={s.kpi}>
            <div className={s.kpiLbl}>{k.lbl}</div>
            <div className={s.kpiVal}>{k.val}</div>
            {k.sub && <div className={`${s.kpiSub} ${k.up === true ? s.kpiUp : ''}`}>{k.sub}</div>}
          </div>
        ))}
      </div>

      <div className={s.row}>
        <Card>
          <CardHeader right={<span style={{ color: '#00C896' }}>▲ +18% cette semaine</span>}>
            Volume semaine (M {cd.sym})
          </CardHeader>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={WEEKLY_DATA} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#00C896" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#00C896" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="d" tick={{ fill: '#415869', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#415869', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#0D1E30', border: '1px solid #193348', borderRadius: 6, color: '#E4EFF8', fontSize: 12 }}
                labelStyle={{ color: '#7A9BB0' }}
              />
              <Area type="monotone" dataKey="v" stroke="#00C896" strokeWidth={2} fill="url(#grad1)" dot={{ fill: '#00C896', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <CardHeader>Répartition pays</CardHeader>
          <div className={s.barStack}>
            {CTRY_SPLIT.map((r, i) => (
              <div key={i} className={s.barRow}>
                <span className={s.barLbl}>{r.name}</span>
                <div className={s.barBg}>
                  <div className={s.barFill} style={{ width: r.pct + '%', background: r.c }} />
                </div>
                <span className={s.barVal}>{r.pct}%</span>
              </div>
            ))}
          </div>
          <div className={s.ctryMinis}>
            {Object.entries(CTRY).map(([k, c]) => (
              <div key={k} className={s.ctryMini}>
                <span style={{ fontSize: 20 }}>{c.flag}</span>
                <div className={s.ctryMiniName}>{c.name}</div>
                <div className={s.ctryMiniOps}>{c.utils.length} services</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader right={
          <Btn ghost sm onClick={() => setView('history')}>Voir tout →</Btn>
        }>
          Transactions récentes — {cd.name} {cd.flag}
        </CardHeader>
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                {['Référence', 'Client', 'Service', 'Montant', 'Mode', 'Statut', 'Heure'].map(c => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {txns.map((t, i) => (
                <tr key={i}>
                  <td className={s.mono}>{t.id}</td>
                  <td className={s.hi}>{t.cli}</td>
                  <td>
                    <span className={s.util}>{t.util}</span>{' '}
                    <span className={s.type}>{t.type}</span>
                  </td>
                  <td className={s.amt}>{fmtN(t.amt, t.co)}</td>
                  <td className={s.mut}>{t.pay.replace('_' + t.co.toLowerCase(), '').toUpperCase()}</td>
                  <td><Badge st={t.st} /></td>
                  <td className={s.mut}>{t.ts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

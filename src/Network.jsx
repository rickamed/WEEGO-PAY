import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { AGENTS, CTRY } from './data';
import { Badge, Card, CardHeader, SectionHeader } from './components';
import s from './Network.module.css';

const TIERS = [
  { num: 3,  lbl: 'Administrateurs', sub: 'Accès total · 3 pays', c: '#00C896' },
  { num: 12, lbl: 'Partenaires',     sub: 'Gestion sous-réseaux', c: '#3B9EFF' },
  { num: 63, lbl: 'Distributeurs',   sub: 'Points de vente actifs', c: '#F59E0B' },
];

const PERF_DATA = [
  { name: 'Orange SN',  txns: 1243, vol: 18.4 },
  { name: 'MTN CI',     txns: 876,  vol: 12.1 },
  { name: 'Alpha GN',   txns: 334,  vol: 5.2  },
  { name: 'Fatou SN',   txns: 218,  vol: 4.8  },
  { name: 'Kouassi CI', txns: 196,  vol: 3.1  },
  { name: 'Mamadou GN', txns: 112,  vol: 0.9  },
];

export default function Network() {
  const [activeTab, setActiveTab] = useState('agents');

  return (
    <div className={s.wrap}>
      <SectionHeader
        title="Gestion du réseau"
        sub="Hiérarchie Admin → Partenaires → Distributeurs/POS · Guinée · Sénégal · Côte d'Ivoire"
      />

      <div className={s.tierGrid}>
        {TIERS.map((t, i) => (
          <div key={i} className={s.tierCard}>
            <div className={s.tierNum} style={{ color: t.c }}>{t.num}</div>
            <div className={s.tierLbl}>{t.lbl}</div>
            <div className={s.tierSub}>{t.sub}</div>
            <div className={s.tierBar} style={{ background: t.c + '22' }}>
              <div className={s.tierBarFill} style={{ width: (t.num / 63 * 100) + '%', background: t.c }} />
            </div>
          </div>
        ))}
      </div>

      <div className={s.tabs}>
        {[['agents', 'Agents actifs'], ['perf', 'Performances'], ['geo', 'Couverture géo']].map(([k, l]) => (
          <button key={k} className={`${s.tab} ${activeTab === k ? s.tabOn : ''}`} onClick={() => setActiveTab(k)}>{l}</button>
        ))}
      </div>

      {activeTab === 'agents' && (
        <Card>
          <CardHeader>Agents — dernière activité</CardHeader>
          <div className={s.agentList}>
            {AGENTS.map((a, i) => (
              <div key={i} className={s.agentRow}>
                <div className={s.agentAva}>{a.init}</div>
                <div className={s.agentInfo}>
                  <div className={s.agentName}>{a.name}</div>
                  <div className={s.agentRole}>{a.role}</div>
                </div>
                <div className={s.agentStats}>
                  <div className={s.agentTxns}>{a.txns} txns</div>
                  <div className={s.agentVol}>{a.vol}</div>
                </div>
                <div className={s.agentStatus}>
                  <Badge st={a.st} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'perf' && (
        <Card>
          <CardHeader>Volume transactions par agent (M)</CardHeader>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={PERF_DATA} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <XAxis dataKey="name" tick={{ fill: '#415869', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#415869', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#0D1E30', border: '1px solid #193348', borderRadius: 6, color: '#E4EFF8', fontSize: 12 }}
              />
              <Bar dataKey="vol" fill="#00C896" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}

      {activeTab === 'geo' && (
        <div className={s.geoGrid}>
          {Object.entries(CTRY).map(([k, c]) => (
            <Card key={k}>
              <div className={s.geoFlag}>{c.flag}</div>
              <div className={s.geoName}>{c.name}</div>
              <div className={s.geoItems}>
                <div className={s.geoItem}><span className={s.geoLbl}>Services actifs</span><span className={s.geoVal}>{c.utils.length}</span></div>
                <div className={s.geoItem}><span className={s.geoLbl}>Opérateurs paiement</span><span className={s.geoVal}>{c.pays.length}</span></div>
                <div className={s.geoItem}><span className={s.geoLbl}>Devise</span><span className={s.geoVal}>{c.sym}</span></div>
                <div className={s.geoItem}><span className={s.geoLbl}>Statut</span><span style={{ color: '#00C896', fontSize: 12, fontWeight: 700 }}>Actif</span></div>
              </div>
              <div className={s.geoUtils}>
                {c.utils.map(u => (
                  <div key={u.id} className={s.geoUtil}>
                    <span>{u.icon}</span>
                    <span>{u.name}</span>
                    <span className={s.geoUtilSub}>{u.ppd ? 'Prépayé' : ''}{u.ppd && u.pod ? ' + ' : ''}{u.pod ? 'Postpayé' : ''}</span>
                  </div>
                ))}
              </div>
              <div className={s.geoPays}>
                {c.pays.map(p => (
                  <span key={p.id} className={s.geoPayBadge} style={{ background: p.c + '22', color: p.c, border: '1px solid ' + p.c + '44' }}>
                    {p.s}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

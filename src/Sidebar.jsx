import React from 'react';
import { CTRY } from './data';
import s from './Sidebar.module.css';

const NAV = [
  { id: 'dashboard', icon: '▤', lbl: 'Tableau de bord' },
  { id: 'factures',  icon: '◈', lbl: 'Payer une facture' },
  { id: 'prepaid',   icon: '⚡', lbl: 'Crédit prépayé' },
  { id: 'history',   icon: '≡', lbl: 'Historique' },
  { id: 'network',   icon: '◎', lbl: 'Réseau' },
];

export default function Sidebar({ view, setView, co, setCo }) {
  return (
    <aside className={s.sidebar}>
      <div className={s.logo}>
        <div className={s.logoMark}>
          <span>WE</span><span>≡</span><span>GO</span><span className={s.logoAcc}> PAY</span>
        </div>
        <div className={s.logoSub}>Plateforme de Paiement</div>
      </div>

      <div className={s.ctrySection}>
        <div className={s.ctryLabel}>Pays actif</div>
        {Object.entries(CTRY).map(([k, c]) => (
          <button
            key={k}
            className={`${s.ctryBtn} ${co === k ? s.ctrySel : ''}`}
            onClick={() => setCo(k)}
          >
            <span className={s.ctryFlag}>{c.flag}</span>
            <span className={s.ctryName}>{c.name}</span>
            <span className={s.ctryCur}>{c.sym}</span>
          </button>
        ))}
      </div>

      <nav className={s.nav}>
        {NAV.map(n => (
          <button
            key={n.id}
            className={`${s.navItem} ${view === n.id ? s.navActive : ''}`}
            onClick={() => setView(n.id)}
          >
            <span className={s.navIcon}>{n.icon}</span>
            {n.lbl}
          </button>
        ))}
      </nav>

      <div className={s.user}>
        <div className={s.userAvatar}>WB</div>
        <div>
          <div className={s.userName}>Wahab BEN GELOUNE</div>
          <div className={s.userRole}>Administrateur Groupe</div>
        </div>
      </div>
    </aside>
  );
}

import React, { useState } from 'react';
import Login from './Login';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import Factures from './Factures';
import Prepaid from './Prepaid';
import History from './History';
import Network from './Network';
import { CTRY } from './data';
import s from './App.module.css';

const VIEW_TITLES = {
  dashboard: 'Tableau de bord',
  factures:  'Payer une facture',
  prepaid:   'Crédit prépayé',
  history:   'Historique des transactions',
  network:   'Gestion du réseau',
};

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [view, setView]         = useState('dashboard');
  const [co, setCo]             = useState('SN');

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

  const cd = CTRY[co];

  return (
    <div className={s.app}>
      <Sidebar view={view} setView={setView} co={co} setCo={v => { setCo(v); setView('dashboard'); }} />

      <div className={s.main}>
        <header className={s.topbar}>
          <div className={s.topbarLeft}>
            <h1 className={s.topbarTitle}>{VIEW_TITLES[view]}</h1>
          </div>
          <div className={s.topbarRight}>
            <span className={s.ctryTag}>{cd.flag} {cd.name}</span>
            <span className={s.dateTag}>
              {new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })} · {new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </span>
            <div className={s.pulse} title="Système opérationnel" />
          </div>
        </header>

        <main className={s.content}>
          {view === 'dashboard' && <Dashboard co={co} setView={setView} />}
          {view === 'factures'  && <Factures  co={co} key={co} />}
          {view === 'prepaid'   && <Prepaid   co={co} key={co} />}
          {view === 'history'   && <History   co={co} />}
          {view === 'network'   && <Network />}
        </main>
      </div>
    </div>
  );
}

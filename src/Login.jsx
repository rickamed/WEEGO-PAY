import React, { useState } from 'react';
import s from './Login.module.css';
import { Btn } from './components';

export default function Login({ onLogin }) {
  const [pwd, setPwd] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 900);
  };

  return (
    <div className={s.wrap}>
      <div className={s.bg} />
      <div className={s.box}>
        <div className={s.logo}>
          <span className={s.logoW}>WE</span>
          <span className={s.logoBar}>≡</span>
          <span className={s.logoGO}>GO</span>
          <span className={s.logoPay}> PAY</span>
        </div>
        <p className={s.sub}>Infrastructure de Paiement · Groupe WEEGO</p>

        <div className={s.avatar}>WB</div>
        <div className={s.userName}>Wahab BEN GELOUNE</div>
        <div className={s.userRole}>Administrateur Groupe · Accès total</div>

        <div className={s.field}>
          <label className={s.label}>Mot de passe</label>
          <input
            className={s.input}
            type="password"
            value={pwd}
            onChange={e => setPwd(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handle()}
            placeholder="••••••••"
            autoFocus
          />
        </div>

        <Btn accent full onClick={handle} disabled={loading} style={{ marginTop: 4, padding: '13px 0', fontSize: 14 }}>
          {loading ? 'Connexion…' : 'Se connecter →'}
        </Btn>

        <div className={s.footer}>
          <span className={s.footerTag}>MFA activé</span>
          <span className={s.footerTag}>TLS 1.3</span>
          <span className={s.footerTag}>AES-256</span>
        </div>
        <p className={s.hint}>Demo : appuyez sur Entrée pour accéder</p>
      </div>
    </div>
  );
}

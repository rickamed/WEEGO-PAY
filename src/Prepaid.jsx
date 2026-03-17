import React, { useState } from 'react';
import { CTRY, fmtN } from './data';
import { StepBar, PayGrid, Field, Input, Select, Btn, SuccessBox, InvoiceBox, SectionHeader } from './components';
import s from './Prepaid.module.css';

export default function Prepaid({ co }) {
  const cd = CTRY[co];
  const ppdUtils = cd.utils.filter(u => u.ppd);
  const [step, setStep] = useState(0);
  const [utilId, setUtilId] = useState(ppdUtils.length === 1 ? ppdUtils[0].id : '');
  const [amt, setAmt] = useState('');
  const [payMethod, setPayMethod] = useState('');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [ref] = useState('WP-' + Math.floor(Math.random() * 90000 + 10000));

  const generate = () => {
    if (!payMethod || !phone || !amt) return;
    setLoading(true);
    setTimeout(() => {
      const raw = Array.from({ length: 20 }, () => Math.floor(Math.random() * 10)).join('');
      setCode(raw.match(/.{1,4}/g).join(' '));
      setStep(3); setLoading(false);
    }, 1400);
  };

  const reset = () => {
    setStep(0);
    setUtilId(ppdUtils.length === 1 ? ppdUtils[0].id : '');
    setAmt(''); setPayMethod(''); setPhone(''); setCode('');
  };

  const util = cd.utils.find(u => u.id === utilId);

  return (
    <div className={s.wrap}>
      <SectionHeader
        title="Crédit prépayé"
        sub={`${cd.name} ${cd.flag} · Génération de codes de recharge 20 chiffres`}
      />
      <StepBar steps={['Service', 'Montant', 'Paiement', 'Code']} current={step} />

      {step === 0 && (
        <div>
          {ppdUtils.length > 1 ? (
            <Field label="Service énergétique">
              <Select value={utilId} onChange={e => setUtilId(e.target.value)}>
                <option value="">-- Sélectionner --</option>
                {ppdUtils.map(u => (
                  <option key={u.id} value={u.id}>{u.icon} {u.name} — {u.sub}</option>
                ))}
              </Select>
            </Field>
          ) : (
            <div className={s.utilCard}>
              <span className={s.utilIcon}>{ppdUtils[0].icon}</span>
              <div>
                <div className={s.utilName}>{ppdUtils[0].name}</div>
                <div className={s.utilSub}>{ppdUtils[0].sub}</div>
              </div>
              <span className={s.utilBadge}>Actif</span>
            </div>
          )}
          <Btn accent onClick={() => { if (ppdUtils.length === 1 || utilId) setStep(1); }} disabled={ppdUtils.length > 1 && !utilId}>
            Continuer →
          </Btn>
        </div>
      )}

      {step === 1 && (
        <div>
          <Field label={`Montant (${cd.sym})`}>
            <Input
              type="number"
              placeholder="Saisir le montant"
              value={amt}
              onChange={e => setAmt(e.target.value)}
              style={{ fontSize: 18, fontWeight: 700 }}
            />
          </Field>
          <div className={s.quickLabel}>Montants rapides</div>
          <div className={s.quickGrid}>
            {cd.quick.map(q => (
              <button
                key={q}
                className={`${s.quickBtn} ${Number(amt) === q ? s.quickSel : ''}`}
                onClick={() => setAmt(q.toString())}
              >
                {new Intl.NumberFormat('fr-FR').format(q)}
              </button>
            ))}
          </div>
          <div className={s.actions}>
            <Btn ghost onClick={() => setStep(0)}>← Retour</Btn>
            <Btn accent onClick={() => { if (amt > 0) setStep(2); }} disabled={!amt || amt <= 0}>
              Continuer →
            </Btn>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <InvoiceBox
            rows={[
              { label: 'Service', val: util?.name + ' — ' + util?.sub },
              { label: 'Montant recharge', val: fmtN(amt, co), accent: true },
            ]}
          />
          <div className={s.payLabel}>Moyen de paiement</div>
          <PayGrid pays={cd.pays} sel={payMethod} setSel={setPayMethod} />
          {payMethod && (
            <Field label={payMethod === 'cb' ? 'Numéro de carte' : 'Téléphone client'}>
              <Input
                placeholder={payMethod === 'cb' ? 'XXXX XXXX XXXX XXXX' : co === 'GN' ? '+224 6X XXX XXX' : '+221 7X XXX XX XX'}
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />
            </Field>
          )}
          <div className={s.actions}>
            <Btn ghost onClick={() => setStep(1)}>← Retour</Btn>
            <Btn accent onClick={generate} disabled={!payMethod || !phone || loading}>
              {loading ? 'Génération du code…' : '⚡ Générer le code'}
            </Btn>
          </div>
        </div>
      )}

      {step === 3 && code && (
        <div>
          <SuccessBox
            icon="⚡"
            title="Code généré avec succès"
            sub="Code transmis au client par SMS et WhatsApp en temps réel."
          />
          <div className={s.codeBox}>
            <div className={s.codeLabel}>Code prépayé</div>
            <div className={s.code}>{code}</div>
            <div className={s.codeHint}>20 chiffres · Valide immédiatement · Usage unique</div>
          </div>
          <InvoiceBox
            rows={[
              { label: 'Référence transaction', val: ref },
              { label: 'Service', val: util?.name },
              { label: 'Montant débité', val: fmtN(amt, co), accent: true },
              { label: 'Horodatage', val: new Date().toLocaleString('fr-FR') },
            ]}
          />
          <Btn accent onClick={reset}>Nouvelle transaction</Btn>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { CTRY, MOCK_INVOICES, fmtN } from './data';
import { StepBar, PayGrid, Field, Input, Select, Btn, Badge, SuccessBox, InvoiceBox, SectionHeader } from './components';
import s from './Factures.module.css';

export default function Factures({ co }) {
  const cd = CTRY[co];
  const [step, setStep] = useState(0);
  const [utilId, setUtilId] = useState('');
  const [contract, setContract] = useState('');
  const [found, setFound] = useState(null);
  const [payMethod, setPayMethod] = useState('');
  const [phone, setPhone] = useState('');
  const [done, setDone] = useState(false);
  const [ref] = useState('WP-' + Math.floor(Math.random() * 90000 + 10000));

  const podUtils = cd.utils.filter(u => u.pod);

  const search = () => {
    const util = cd.utils.find(u => u.id === utilId);
    if (!util || !contract) return;
    const inv = MOCK_INVOICES[utilId]?.[co];
    if (inv) { setFound({ ...inv, utilName: util.name, utilSub: util.sub }); setStep(1); }
    else { alert('Contrat introuvable — utilisez un numéro de démonstration.'); }
  };

  const confirm = () => {
    if (!payMethod || !phone) return;
    setStep(2);
    setTimeout(() => { setDone(true); setStep(3); }, 1400);
  };

  const reset = () => {
    setStep(0); setUtilId(''); setContract(''); setFound(null);
    setPayMethod(''); setPhone(''); setDone(false);
  };

  return (
    <div className={s.wrap}>
      <SectionHeader
        title="Payer une facture"
        sub={`${cd.name} ${cd.flag} · Règlement postpayé — électricité, eau, assainissement`}
      />
      <StepBar steps={['Service', 'Facture', 'Paiement', 'Confirmation']} current={step} />

      {step === 0 && (
        <div className={s.form}>
          <Field label="Service">
            <Select value={utilId} onChange={e => setUtilId(e.target.value)}>
              <option value="">-- Sélectionner un service --</option>
              {podUtils.map(u => (
                <option key={u.id} value={u.id}>{u.icon} {u.name} — {u.sub}</option>
              ))}
            </Select>
          </Field>
          <Field label="Numéro de contrat / compteur">
            <Input
              placeholder="Ex: SN-33-40821"
              value={contract}
              onChange={e => setContract(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && search()}
            />
          </Field>
          <Btn accent onClick={search} disabled={!utilId || !contract}>
            Rechercher la facture
          </Btn>

          <div className={s.demoBox}>
            <div className={s.demoTitle}>Contrats de démonstration disponibles</div>
            {podUtils.map(u => {
              const inv = MOCK_INVOICES[u.id]?.[co];
              return inv ? (
                <div key={u.id} className={s.demoRow}>
                  <span className={s.demoUtil}>{u.icon} {u.id}</span>
                  <span
                    className={s.demoContract}
                    onClick={() => { setUtilId(u.id); setContract(inv.contract); }}
                  >
                    {inv.contract}
                  </span>
                  <span className={s.demoHint}>cliquer pour remplir</span>
                </div>
              ) : null;
            })}
          </div>
        </div>
      )}

      {step >= 1 && found && step < 3 && (
        <div>
          <InvoiceBox
            rows={[
              { label: 'Service', val: found.utilName + ' — ' + found.utilSub },
              { label: 'Client', val: found.cli },
              { label: 'Contrat', val: found.contract },
              { label: 'Période', val: found.period },
              found.kwh && { label: 'Consommation', val: found.kwh + ' kWh' },
              found.m3  && { label: 'Consommation', val: found.m3 + ' m³' },
              { label: 'Échéance', val: found.due, warn: true },
            ].filter(Boolean)}
            totalLabel="Montant dû"
            totalVal={fmtN(found.amt, co)}
          />

          {step === 1 && (
            <div className={s.actions}>
              <Btn ghost onClick={() => setStep(0)}>← Retour</Btn>
              <Btn accent onClick={() => setStep(2)}>Payer {fmtN(found.amt, co)} →</Btn>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className={s.payLabel}>Choisir le moyen de paiement</div>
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
                <Btn accent onClick={confirm} disabled={!payMethod || !phone}>
                  {done ? 'Traitement…' : 'Confirmer le paiement'}
                </Btn>
              </div>
            </div>
          )}
        </div>
      )}

      {step === 3 && done && (
        <div>
          <SuccessBox
            icon="✓"
            title="Paiement effectué avec succès"
            sub={`Facture ${found.utilName} réglée. Reçu transmis par SMS et WhatsApp.`}
          />
          <InvoiceBox
            rows={[
              { label: 'Référence transaction', val: ref },
              { label: 'Montant payé', val: fmtN(found.amt, co), accent: true },
              { label: 'Horodatage', val: new Date().toLocaleString('fr-FR') },
              { label: 'Statut', val: 'Validé par ' + found.utilName },
            ]}
          />
          <Btn accent onClick={reset}>Nouvelle transaction</Btn>
        </div>
      )}
    </div>
  );
}

import React from 'react';
import s from './components.module.css';

export function Badge({ st }) {
  const map = { success: [s.bSuccess, 'Succès'], failed: [s.bFailed, 'Échoué'], pending: [s.bPending, 'En cours'] };
  const [cls, lbl] = map[st] || [s.bSuccess, 'OK'];
  return <span className={`${s.badge} ${cls}`}>{lbl}</span>;
}

export function Btn({ children, accent, ghost, sm, full, disabled, onClick, style }) {
  return (
    <button
      className={`${s.btn} ${accent ? s.btnAcc : ''} ${ghost ? s.btnGhost : ''} ${sm ? s.btnSm : ''} ${full ? s.btnFull : ''}`}
      disabled={disabled}
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
}

export function Field({ label, children }) {
  return (
    <div className={s.field}>
      <label className={s.fieldLabel}>{label}</label>
      {children}
    </div>
  );
}

export function Input({ ...props }) {
  return <input className={s.input} {...props} />;
}

export function Select({ children, ...props }) {
  return <select className={s.select} {...props}>{children}</select>;
}

export function Card({ children, style }) {
  return <div className={s.card} style={style}>{children}</div>;
}

export function CardHeader({ children, right }) {
  return (
    <div className={s.cardHeader}>
      <span>{children}</span>
      {right && <span className={s.cardHeaderRight}>{right}</span>}
    </div>
  );
}

export function StepBar({ steps, current }) {
  return (
    <div className={s.stepBar}>
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div className={s.step}>
            <div className={`${s.stepDot} ${i < current ? s.stepDone : i === current ? s.stepActive : s.stepTodo}`}>
              {i < current ? '✓' : i + 1}
            </div>
            <span className={`${s.stepLbl} ${i < current ? s.stepDone : i === current ? s.stepActive : s.stepTodo}`}>
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={s.stepLine} style={{ background: i < current ? '#00C896' : '#193348' }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export function PayGrid({ pays, sel, setSel }) {
  return (
    <div className={s.payGrid}>
      {pays.map(p => (
        <button key={p.id} className={`${s.payBtn} ${sel === p.id ? s.payBtnSel : ''}`} onClick={() => setSel(p.id)}>
          <div className={s.payLogo} style={{ background: p.c }}>{p.s}</div>
          <div className={s.payName}>{p.n}</div>
        </button>
      ))}
    </div>
  );
}

export function SuccessBox({ icon, title, sub }) {
  return (
    <div className={s.successBox}>
      <div className={s.successIcon}>{icon}</div>
      <div className={s.successTitle}>{title}</div>
      <div className={s.successSub}>{sub}</div>
    </div>
  );
}

export function InvoiceBox({ rows, totalLabel, totalVal }) {
  return (
    <div className={s.invoiceBox}>
      <div className={s.invoiceRows}>
        {rows.map((r, i) => (
          <div key={i} className={s.invoiceRow}>
            <span className={s.invoiceRowLbl}>{r.label}</span>
            <span className={s.invoiceRowVal} style={r.accent ? { color: '#00C896' } : r.warn ? { color: '#F59E0B' } : {}}>{r.val}</span>
          </div>
        ))}
      </div>
      {totalLabel && (
        <div className={s.invoiceTotal}>
          <span className={s.invoiceTotalLbl}>{totalLabel}</span>
          <span className={s.invoiceTotalVal}>{totalVal}</span>
        </div>
      )}
    </div>
  );
}

export function SectionHeader({ title, sub }) {
  return (
    <div className={s.sectionHeader}>
      <h2 className={s.sectionTitle}>{title}</h2>
      {sub && <p className={s.sectionSub}>{sub}</p>}
    </div>
  );
}

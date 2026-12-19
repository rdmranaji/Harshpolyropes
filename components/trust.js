'use client';
import { useState } from 'react';
import { CO } from '@/lib/data';

function Copy({ text }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="copy" onClick={async () => {
      try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1600); } catch {}
    }}>{done ? 'Copied' : 'Copy'}</button>
  );
}

/* Bank details with copy buttons and an anti-fraud note */
export function BankDetails() {
  const b = CO.bank;
  const rows = [['Account name', b.holder], ['Bank', `${b.bank}, ${b.branch}`], ['Account number', b.acc, true], ['IFSC', b.ifsc, true]];
  return (
    <div className="bank reveal" id="bank">
      <h3>Bank details for payment</h3>
      <dl>{rows.map(([k, v, c]) => <div key={k}><dt>{k}</dt><dd><span>{v}</span>{c && <Copy text={v} />}</dd></div>)}</dl>
      <p className="bank-warn"><b>Safety first:</b> we never change our bank details by message or email. Before paying, call {CO.people[0][0]} on {CO.people[0][1]} to confirm. Payments go only to the account above, in the company&apos;s name.</p>
    </div>
  );
}

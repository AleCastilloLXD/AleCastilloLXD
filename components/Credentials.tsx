import React from 'react';
import { CONTACT } from '../constants';

/** Verified figures only: keep these in step with the CV and LinkedIn. */
const FACTS = [
  { value: '10+', label: 'Years in digital learning' },
  { value: '8', label: 'Years in healthcare compliance training' },
  { value: 'EN / ES', label: 'Bilingual' },
];

export const Credentials: React.FC = () => (
  <section aria-label="Credentials" className="bg-mist2 border-b border-lilac">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-7">
      <dl className="grid grid-cols-1 sm:grid-cols-3 sm:divide-x divide-lilac">
        {FACTS.map(f => (
          <div key={f.label} className="flex sm:flex-col sm:items-center gap-x-4 py-1.5 sm:py-0 sm:px-4 sm:text-center">
            <dt className="order-2 sm:order-none text-ink text-[0.95rem]">{f.label}</dt>
            <dd className="order-1 sm:order-none w-24 sm:w-auto shrink-0 whitespace-nowrap font-display text-2xl md:text-3xl font-bold text-plum">{f.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-center text-sm text-ink">{CONTACT.location} · Open to full-time remote roles</p>
    </div>
  </section>
);

'use client';

import { useState } from 'react';
import { bookingUrl, contact } from '@/lib/site';

export function GiftVoucherPhoto({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      src="/images/ajandekutalvany.webp"
      alt="Kinga Nails saját ajándékutalványa ünnepi piros megvilágításban, virágokkal és gyöngyökkel"
      width={1440}
      height={1080}
      onError={() => setFailed(true)}
      className={'h-auto w-full object-contain ' + className}
    />
  );
}

export function GiftVoucherBanner() {
  const [photoFailed, setPhotoFailed] = useState(false);
  return (
    <section aria-labelledby="gift-voucher-title" className="pt-[86px] max-[700px]:pt-[72px]">
      <div className={'mx-auto grid max-w-[1440px] grid-cols-1 items-center bg-[#35131f] text-[#fff5e8] ' + (photoFailed ? '' : 'lg:grid-cols-2')}>
        {!photoFailed && <img src="/images/ajandekutalvany.webp" alt="Kinga Nails saját ajándékutalványa ünnepi piros megvilágításban" width={1440} height={1080} onError={() => setPhotoFailed(true)} className="h-auto w-full object-contain" />}
        <div className="px-6 py-10 sm:px-12 lg:px-16 lg:py-16">
          <p className="mb-4 text-xs font-semibold tracking-[.18em] uppercase text-[#e5c597]">Kinga Nails Art · Ajándékutalvány</p>
          <h2 id="gift-voucher-title" className="font-serif text-4xl leading-tight font-normal sm:text-5xl" style={{ fontFamily: 'var(--font-heading)' }}>Ajándékozz szépséget és énidőt!</h2>
          <p className="mt-4 font-serif text-xl italic text-[#e5c597]">Apró öröm, maradandó élmény.</p>
          <p className="mt-4 leading-relaxed">Lepd meg szeretteidet egy elegáns Kinga Nails ajándékutalvánnyal. Személyes átvétel Debrecenben, a Tócóskert tér 5. szám alatt, vagy előre egyeztetett helyen és időpontban.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="/ajandekutalvany" className="inline-flex min-h-12 items-center bg-[#e5c597] px-5 py-3 text-sm font-semibold text-[#35131f]">Ajándékutalvány – részletek</a>
            <a href={contact.phoneHref} className="inline-flex min-h-12 items-center border border-[#e5c597] px-5 py-3 text-sm">{contact.phoneDisplay}</a>
            <a href={bookingUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center border border-[#e5c597] px-5 py-3 text-sm">Online időpontfoglalás</a>
          </div>
        </div>
      </div>
    </section>
  );
}

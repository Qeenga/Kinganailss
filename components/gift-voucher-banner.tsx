import { bookingUrl, contact } from '@/lib/site';

const photo = '/images/ajandekutalvany.webp';

export function GiftVoucherPhoto({ className = '' }: { className?: string }) {
  return <img src={photo} alt="Kinga Nails saját ajándékutalványa ünnepi piros megvilágításban, virágokkal és gyöngyökkel" width={480} height={360} className={'h-auto w-full object-contain ' + className} />;
}

export function GiftVoucherBanner() {
  return (
    <section className="gift-main-hero" aria-labelledby="gift-voucher-title">
      <div className="gift-main-grid">
        <div className="gift-main-copy">
          <p className="gift-main-kicker">Kinga Nails Art · Karácsonyi ajándékötlet</p>
          <h1 id="gift-voucher-title">Ajándékutalvány<span>Ajándékozz szépséget és énidőt!</span></h1>
          <p className="gift-main-slogan">Apró öröm, maradandó élmény.</p>
          <p className="gift-main-description">Lepd meg szeretteidet egy elegáns Kinga Nails ajándékutalvánnyal. Az értéket és a szolgáltatást együtt egyeztetjük.</p>
          <a className="gift-main-primary" href="/ajandekutalvany">Ajándékutalvány – részletek és igénylés <span aria-hidden="true">↗</span></a>
          <div className="gift-main-actions">
            <a href={contact.phoneHref}>Hívás: {contact.phoneDisplay}</a>
            <a href={bookingUrl} target="_blank" rel="noreferrer">Online időpontfoglalás</a>
          </div>
          <p className="gift-main-address">Személyes átvétel: Debrecen, Tócóskert tér 5., vagy előre egyeztetett helyen és időpontban.</p>
          <a className="gift-main-more" href="#a-studio">Ismerd meg a stúdiót ↓</a>
        </div>
        <a className="gift-main-photo" href="/ajandekutalvany" aria-label="Ajándékutalvány részletei és igénylése">
          <img src={photo} alt="A Kinga Nails valódi, bordó-arany ajándékutalványa virágokkal és gyöngyökkel" width={480} height={360} fetchPriority="high" />
          <span>Ajándékutalvány megtekintése ↗</span>
        </a>
      </div>
    </section>
  );
}

import type { Metadata } from 'next';
import { GiftVoucherPhoto } from '@/components/gift-voucher-banner';
import { bookingUrl, contact } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Ajándékutalvány | Kinga Nails Debrecen',
  description: 'Ajándékozz szépséget és énidőt Kinga Nails ajándékutalvánnyal. Személyes átvétel Debrecenben, előzetes egyeztetéssel.',
  alternates: { canonical: 'https://debrecenmukorom.hu/ajandekutalvany' },
};

function ContactLinks() {
  return <div className="my-6 flex flex-wrap gap-3"><a className="gold-button inline-flex items-center" href={contact.phoneHref}>Hívás: {contact.phoneDisplay}</a><a className="gold-button inline-flex items-center" href={bookingUrl} target="_blank" rel="noreferrer">Online időpontfoglalás</a></div>;
}

export default function GiftVoucherPage() {
  return (
    <main className="mx-auto max-w-[1000px] px-6 pb-20 pt-[140px] sm:px-12">
      <p className="section-kicker">Kinga Nails Art · Ajándékutalvány</p>
      <h1 className="!text-4xl sm:!text-6xl">Ajándékozz szépséget és <em>énidőt!</em></h1>
      <p className="mt-5 text-xl italic">Apró öröm, maradandó élmény.</p>
      <ContactLinks />
      <GiftVoucherPhoto className="my-8" />
      <article className="space-y-5 leading-relaxed">
        <p>Néha a legszebb ajándék nem egy tárgy, hanem egy élmény. Egy kis kikapcsolódás, néhány nyugodt pillanat, amikor minden a megajándékozottról szól. Lepd meg szeretteidet egy elegáns Kinga Nails ajándékutalvánnyal!</p>
        <h2 className="!text-3xl">Tökéletes ajándék, bármilyen alkalomra</h2>
        <p>Karácsonyra, születésnapra, névnapra, évfordulóra, anyák napjára vagy egyszerűen egy kedves meglepetésként. Az elegáns, márványos, bordó-arany utalvány saját logóval díszített borítékban adható át.</p>
        <h2 className="!text-3xl">Hogyan igényelhető?</h2>
        <p>Keress bizalommal telefonon! Az utalvány értékét, a választott szolgáltatást és az érvényességi, felhasználási feltételeket előzetesen egyeztetjük. Ha nem tudod, melyik szolgáltatást válaszd, szívesen segítek.</p>
        <h2 className="!text-3xl">Hol vehető át?</h2>
        <p>Az ajándékutalvány személyesen, előzetes egyeztetés után vehető át: <strong>Debrecen, Tócóskert tér 5.</strong> Igény esetén más, előre megbeszélt helyszínen és időpontban is átvehető.</p>
        <h2 className="!text-3xl">Hogyan használható fel?</h2>
        <p>A megajándékozott telefonon vagy az online időpontfoglalón keresztül egyeztethet időpontot. Az utalványon található QR-kódok a portfólióhoz, a weboldalhoz és az online foglaláshoz vezetnek.</p>
        <p>Szeretettel várlak téged és megajándékozott szeretteidet!</p>
      </article>
      <ContactLinks />
    </main>
  );
}

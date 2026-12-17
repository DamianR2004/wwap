<script>
  import Foto from '$lib/components/atoms/Foto.svelte';
  import Meta from '$lib/components/atoms/Meta.svelte';

  /*
    Samenwerkingspartners, zonder indeling in groepen.
    logo     bestand in /static/images/partners, overgenomen van de eigen website van de partner
    donker   true voor een wit logo: dat staat op een petrol tegel
  */
  const partners = [
    { naam: 'Gemeente Ede', website: 'https://www.ede.nl', logo: 'gemeente-ede.svg' },
    { naam: 'Gemeente Wageningen', website: 'https://www.wageningen.nl', logo: 'gemeente-wageningen.png' },
    { naam: 'De Wagon', website: 'https://www.dewagon.nl', logo: 'de-wagon.webp' },
    { naam: 'El Arte de la Vida', website: 'https://elartedelavida.nl', logo: 'el-arte-de-la-vida.png' },
    { naam: 'Woningstichting Wageningen', website: 'https://www.wswageningen.nl', logo: 'woningstichting-wageningen.gif' },
    { naam: 'Netwerk Dien je Stad', website: 'https://netwerkdienjestad.nl', logo: 'netwerk-dien-je-stad.svg' },
    { naam: 'Pro Persona', website: 'https://www.propersona.nl', logo: 'pro-persona.svg' },
    { naam: 'IrisZorg', website: 'https://www.iriszorg.nl', logo: 'iriszorg.svg' },
    { naam: 'Karakter', website: 'https://www.karakter.com', logo: 'karakter.svg', donker: true },
    { naam: 'Eleos', website: 'https://www.eleos.nl', logo: 'eleos.svg', donker: true },
    { naam: 'Woonstede', website: 'https://www.woonstede.nl', logo: 'woonstede.png' },
    { naam: 'Malkander', website: 'https://www.malkander-ede.nl', logo: 'malkander.png' },
    { naam: 'TEAM ED', website: 'https://www.teamed.nl', logo: 'team-ed.png' },
    { naam: 'Klachtenportaal Zorg', website: 'https://www.klachtenportaalzorg.nl', logo: 'klachtenportaal-zorg.svg', donker: true },
    { naam: 'Kiwa', website: 'https://www.kiwa.com/nl', logo: 'kiwa.svg' },
    { naam: 'Com.Pas', website: 'https://www.compasnl.com', logo: 'com-pas.svg' },
    { naam: 'Landwinkel Doesburger Erf', website: 'https://doesburgererf.nl', logo: 'doesburger-erf.svg' },
    { naam: 'Eekhoeve', website: 'https://www.eekhoeve.nl', logo: 'eekhoeve.png', donker: true }
  ];
</script>

<Meta
  titel="Partners"
  beschrijving="Perspectief bouw je niet alleen. WWAP werkt met korte lijnen samen met gemeenten, woningcorporaties, behandelaars en werkplekken."
/>

<main id="inhoud">
<section>
  <h1>Samenwerken aan perspectief</h1>

  <div>
    <p>
      Perspectief bouw je niet alleen. Het zit in onze naam, en het is ook hoe we
      werken. Een jongere die bij WWAP woont of begeleiding krijgt, heeft vaak met
      meerdere mensen en organisaties te maken: de gemeente, een
      woningcorporatie, een behandelaar, een werkplek of dagbesteding. Wij zorgen
      dat zij elkaar kennen en dezelfde kant op kijken.
    </p>

    <p>
      Dat doen we met korte lijnen en eerlijke afspraken. We delen wat nodig is,
      stemmen af wie wat doet en houden steeds het belang van de jongere voor
      ogen. Zo ontstaat er een netwerk dat helpt om stap voor stap verder te
      komen: naar een eigen woning, werk of een zinvolle daginvulling.
    </p>
  </div>

  <Foto naam="handen-samen" voorrang />
</section>

<section>
  <h2>Voor gemeenten en verwijzers</h2>

  <p>
    Voor gemeenten en verwijzers willen we een partner zijn die bereikbaar is,
    eerlijk communiceert en ook bij ingewikkelde vragen blijft meedenken. We
    kijken zorgvuldig of onze begeleiding past bij de jongere en bespreken
    verwachtingen vooraf. Tijdens de begeleiding houden we de lijnen kort en
    signaleren we tijdig wanneer iets verandert.
  </p>
</section>

<section>
  <h2>Voor samenwerkingspartners</h2>

  <p>
    We werken samen met zorg- en welzijnsorganisaties in de regio wanneer een
    jongere aanvullende ondersteuning nodig heeft of een vraag buiten ons eigen
    aanbod valt. Door goed af te stemmen, kunnen verschillende vormen van
    ondersteuning beter op elkaar aansluiten.
  </p>
</section>

<section>
  <h2>Onze samenwerkingspartners</h2>

  <ul>
    {#each partners as partner (partner.naam)}
      <li>
        <!-- Logo en naam samen één link; logo decoratief (alt=""), de naam is de linktekst -->
        <a href={partner.website} rel="noopener noreferrer">
          <div data-achtergrond={partner.donker ? 'donker' : undefined}>
            <img src="/images/partners/{partner.logo}" alt="" loading="lazy" decoding="async" />
          </div>
          <span>{partner.naam}</span>
        </a>
      </li>
    {/each}
  </ul>

  <div>
    <p>
      Wil je weten wat WWAP in een specifieke situatie kan betekenen? Of wil je
      verkennen hoe we kunnen samenwerken? Neem contact met ons op. We maken
      graag tijd voor een eerste gesprek.
    </p>
    <a href="/contact">Neem contact op</a>
  </div>
</section>
</main>

<style>
  /* Meer lucht tussen kop, raster en de tekst eronder */
  main > section:has(> ul) {
    gap: 2rem;
  }

  /* Partnerraster: 2 kolommen op mobiel, 3 op tablet, 4 vanaf laptop */
  ul {
    list-style: none;
    padding: 0; /* UA-default neutraliseren */
    justify-self: stretch;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem 1rem;
  }

  @media (min-width: 48rem) {
    ul {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 2.5rem 1.5rem;
    }
  }

  @media (min-width: 64rem) {
    ul {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 3rem 2rem;
    }
  }

  li {
    max-width: none;
  }

  /* Hele kaart (tegel + naam) is de link */
  li > a {
    display: grid;
    align-content: start;
    gap: 0.75rem;
    text-decoration: none;
  }

  /* Vierkante tegel; het logo past in een vak van 80% breed en 55% hoog,
     zodat vierkante logo's niet veel zwaarder ogen dan brede */
  li > a > div {
    display: grid;
    place-items: center;
    aspect-ratio: 1;
    overflow: hidden;
    background-color: var(--color-bg-subtle);
    border-radius: 0.5rem;
  }

  li > a > div[data-achtergrond='donker'] {
    background-color: var(--color-petrol);
  }

  li > a > div > img {
    width: 80%;
    height: 55%;
    object-fit: contain;
    transition: transform 400ms cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  li > a > span {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 700;
    line-height: 1.3;
    color: var(--color-petrol);
    hyphens: auto;
    text-decoration: underline;
    text-decoration-thickness: 1.5px;
    text-underline-offset: 0.25em;
  }

  /* Hover/focus: logo schaalt licht op, naam wordt oranje */
  li > a:hover > div > img,
  li > a:focus-visible > div > img {
    transform: scale(1.08);
  }

  li > a:hover > span {
    color: var(--color-orange-dark);
  }

  @media (prefers-reduced-motion: reduce) {
    li > a:hover > div > img,
    li > a:focus-visible > div > img {
      transform: none;
    }
  }
</style>

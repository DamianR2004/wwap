<script>
  import Meta from '$lib/components/atoms/Meta.svelte';
  import Placeholder from '$lib/components/atoms/Placeholder.svelte';

  /*
    Aanmelden gaat per e-mail (geen formulier). De knop opent het mailprogramma
    met de woonvorm in het onderwerp.
    TODO: adres checken bij WWAP. Een ö in een e-mailadres werkt niet bij alle
    mailservers en mailprogramma's; mogelijk is het zorgcoordinatie@wwap.nl.
  */
  const zorgcoordinatie = 'zorgcoördinatie@wwap.nl';

  const aanmeldMail = (woonvorm) =>
    `mailto:${zorgcoordinatie}?subject=${encodeURIComponent(`Aanmelding ${woonvorm}`)}`;
</script>

<Meta
  titel="Aanmelden"
  beschrijving="Meld je aan bij WWAP voor beschermd wonen, beschermd thuis of ambulante begeleiding, of meld als professional iemand aan."
/>

<main id="inhoud">
<section>
  <h1>Aanmelden</h1>

  <p>
    Wil je begeleiding van WWAP, of wil je als professional iemand aanmelden?
    Kies hieronder de woonvorm die bij je past en meld je aan. Onze
    zorgcoördinatoren nemen daarna contact met je op voor een eerste
    kennismaking.
  </p>

  <section>
    <h2>Beschermd wonen</h2>

    <!-- TODO: foto van de locatie (WWAP levert aan), liggend (3:2) -->
    <Placeholder label="Foto locatie volgt" />

    <p>
      Voor jongvolwassenen van 18 tot en met 27 jaar die extra ondersteuning
      nodig hebben om zelfstandig te wonen en hun weg te vinden in het dagelijks
      leven. Je hebt een eigen kamer en woont samen met maximaal vijf andere
      bewoners in een groepsvorm. Voor beschermd wonen meld je je aan bij de
      gemeente waar je woont. Wil je alvast laten weten dat je graag bij WWAP
      wilt wonen? Of ben je verwijzer? Gebruik dan de knop hieronder.
    </p>

    <a href={aanmeldMail('beschermd wonen')}>Aanmelden voor beschermd wonen</a>
  </section>

  <section>
    <h2>Beschermd thuis</h2>

    <!-- TODO: foto van een van de locaties (WWAP levert aan), liggend (3:2) -->
    <Placeholder label="Foto locatie volgt" />

    <p>
      Voor jongvolwassenen van 18 tot en met 27 jaar die steeds zelfstandiger
      worden, maar nog wel ondersteuning nodig hebben. Je hebt een eigen kamer op
      een van onze beschermd-thuislocaties, met begeleiding dichtbij en 24/7
      bereikbaarheid voor ondersteuning. Woon je thuis? Dan kunnen we ook
      begeleiding bieden in je eigen thuissituatie, voor volwassenen van 18 tot
      en met 35 jaar.
    </p>

    <a href={aanmeldMail('beschermd thuis')}>Aanmelden voor beschermd thuis</a>
  </section>

  <section>
    <h2>Ambulante begeleiding</h2>

    <!-- TODO: foto van begeleiding in de thuissituatie (WWAP levert aan), liggend (3:2) -->
    <Placeholder label="Foto begeleiding thuis volgt" />

    <p>
      Voor jongvolwassenen die zelfstandig kunnen wonen en op bepaalde gebieden
      ondersteuning nodig hebben. Een begeleider komt op geplande momenten bij je
      thuis en helpt je om weer grip te krijgen op praktische en dagelijkse
      zaken.
    </p>

    <a href={aanmeldMail('ambulante begeleiding')}>Aanmelden voor ambulante begeleiding</a>
  </section>
</section>

<section>
  <h2>Contact met de zorgcoördinatoren</h2>

  <dl>
    <div>
      <dt>E-mail</dt>
      <!-- TODO: adres checken, zie bovenaan -->
      <dd><a href="mailto:{zorgcoordinatie}">{zorgcoordinatie}</a></dd>
    </div>
    <div>
      <dt>Telefoon kantoor</dt>
      <dd>
        <a href="tel:+31626778209">06 26778209</a>
        (maandag tot en met vrijdag, <time datetime="08:30">08.30</time> tot
        <time datetime="17:00">17.00</time> uur)
      </dd>
    </div>
  </dl>
</section>
</main>

<style>
  /* Drie woonvormblokken: onder elkaar op mobiel/tablet, naast elkaar vanaf laptop */
  main > section:first-child {
    justify-items: stretch;
  }

  main > section:first-child > h1,
  main > section:first-child > p {
    justify-self: start;
  }

  /*
    Blok, rijen: lege rij, kop, foto, tekst, knop, lege rij.
    De tekstrij rekt op (1fr), zodat de knoppen van blokken met verschillende
    tekstlengtes op dezelfde hoogte staan. Binnenruimte via lege tracks.
  */
  section > section {
    grid-template-columns: 1.5rem minmax(0, 1fr) 1.5rem;
    grid-template-rows: 0.5rem auto auto 1fr auto 0.5rem;
    align-content: start;
    justify-items: start;
    background-color: var(--color-bg-subtle);
    border-radius: 0.75rem;
  }

  section > section::before,
  section > section::after {
    content: '';
  }

  section > section > *,
  section > section > :global([aria-hidden='true']),
  section > section::before,
  section > section::after {
    grid-column: 2;
  }

  /*
    Aanmeldknop in een blok: afgeronde rechthoek over de volle blokbreedte i.p.v.
    een pil. De knopteksten passen in de smalle blokken niet op één regel, en een
    pil met twee regels oogt rommelig. Transparante rand = verticale binnenruimte.
  */
  section > section > a[href^='mailto:'] {
    justify-self: stretch;
    justify-content: center;
    min-height: 3.25rem;
    font-weight: 700;
    text-wrap: balance;
    border-block-width: 0.625rem;
    border-radius: 0.5rem;
  }

  /* Koppen in de blokken niet afbreken: balance + hyphens gaf "Ambulan-te" op mobiel */
  section > section > h2 {
    hyphens: manual;
  }

  @media (min-width: 64rem) {
    main > section:first-child {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      column-gap: 2rem;
    }

    main > section:first-child > h1,
    main > section:first-child > p {
      grid-column: 1 / -1;
    }

    /* Subgrid: kop, foto, tekst en knop lopen over de drie blokken gelijk,
       ook als een kop over twee regels breekt */
    section > section {
      grid-row: span 6;
      grid-template-rows: subgrid;
      row-gap: 1rem;
    }

    section > section::before,
    section > section::after {
      height: 0.5rem;
    }
  }

  /* Contactblok als kaart, zoals op de contactpagina */
  main > section:last-child {
    grid-template-columns: 2rem minmax(0, 1fr) 2rem;
    background-color: var(--color-bg-subtle);
    border-radius: 0.75rem;
  }

  main > section:last-child::before,
  main > section:last-child::after {
    content: '';
  }

  main > section:last-child > *,
  main > section:last-child::before,
  main > section:last-child::after {
    grid-column: 2;
  }

  dl {
    display: grid;
    gap: 1.25rem;
  }

  dl > div {
    display: grid;
    gap: 0.25rem;
  }

  dt {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 700;
    font-size: 0.875rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--color-petrol);
  }

  dd {
    font-size: 1.125rem;
  }

  /* Lang e-mailadres mag op smalle schermen afbreken */
  dd > a[href^='mailto:'] {
    overflow-wrap: anywhere;
  }
</style>

<script>
  import Foto from '$lib/components/atoms/Foto.svelte';
  import Meta from '$lib/components/atoms/Meta.svelte';
  import Uitgelicht from '$lib/components/atoms/Uitgelicht.svelte';
  import AanmeldBlok from '$lib/components/organims/AanmeldBlok.svelte';
</script>

<Meta
  titel="Beschermd thuis"
  beschrijving="Beschermd thuis bij WWAP: een eigen kamer op onze locaties of begeleiding in je eigen huis, met 24/7 bereikbaarheid voor ondersteuning."
/>

<main id="inhoud">
<section>
  <hgroup>
    <h1>Beschermd thuis</h1>
    <p>Een eigen plek, met ondersteuning die bij jou past.</p>
  </hgroup>

  <div>
    <p>
      Soms heb je ondersteuning nodig om zelfstandig te wonen en je weg te vinden
      in het dagelijks leven. WWAP biedt beschermd thuis aan jongvolwassenen van
      18 tot en met 27 jaar die steeds zelfstandiger worden, maar hier nog wel
      ondersteuning van begeleiding nodig hebben.
    </p>

    <p>
      Je hebt een eigen kamer en woont samen met andere bewoners in een
      groepsverband. Op onze beschermd-thuislocaties krijg je de ruimte om aan je
      zelfstandigheid te werken, met begeleiding dichtbij. Er is 24/7
      bereikbaarheid voor ondersteuning, zowel op geplande als ongeplande
      momenten.
    </p>
  </div>

  <Foto naam="woonkamer-bank" voorrang />
</section>

<section data-teken>
  <h2>Hoe wij werken</h2>

  <p>
    Bij WWAP staat persoonlijke begeleiding centraal. Iedereen is anders en heeft
    eigen wensen, mogelijkheden en uitdagingen. Daarom bieden we begeleiding op
    maat, passend bij jouw situatie en hulpvragen.
  </p>

  <p>
    De begeleider is op vaste momenten aanwezig. Daarnaast heb je wekelijks een
    contactmoment met je begeleider. Samen bespreek je wat goed gaat, waar je
    tegenaan loopt en welke ondersteuning je nodig hebt. Ook kijken jullie welke
    volgende stap haalbaar is.
  </p>

  <p>
    We stimuleren je om zelf keuzes te maken, verantwoordelijkheid te nemen en
    steeds meer zaken zelfstandig op te pakken. Je leert bijvoorbeeld om je
    hulpvraag uit te stellen en eerst zelf naar oplossingen te zoeken.
  </p>
</section>

<section data-teken>
  <h2>Wat kun je verwachten?</h2>

  <p>
    Je krijgt ondersteuning op verschillende leefgebieden, afgestemd op jouw
    persoonlijke behoeften en doelen. Denk hierbij aan:
  </p>

  <ul>
    <li>
      <span>
        <strong>Huishouden:</strong> samen koken en leren om huishoudelijke taken
        zelfstandig uit te voeren.
      </span>
    </li>
    <li>
      <span>
        <strong>Financiën:</strong> leren omgaan met geld en budgetteren.
      </span>
    </li>
    <li>
      <span>
        <strong>Administratie:</strong> overzicht houden en je administratie
        regelen.
      </span>
    </li>
    <li>
      <span>
        <strong>Praktische zaken:</strong> ondersteuning bij afspraken en dagelijkse
        regelzaken.
      </span>
    </li>
  </ul>

  <Uitgelicht>
    <strong>Maatwerk staat centraal.</strong> Samen kijken we welke ondersteuning
    jij nodig hebt om stappen vooruit te zetten.
  </Uitgelicht>
</section>

<section data-teken>
  <h2>Beschermd thuis in de thuissituatie</h2>

  <p>
    Naast wonen op een van onze locaties voor beschermd thuis, kunnen wij ook
    begeleiding en ondersteuning bieden in je eigen thuissituatie.
  </p>

  <p>
    Soms heb je ondersteuning nodig om zelfstandig thuis te kunnen wonen en je weg
    te vinden in het dagelijks leven. WWAP biedt beschermd thuis aan volwassenen
    van 18 tot en met 35 jaar die thuis wonen en behoefte hebben aan begeleiding
    en ondersteuning in hun eigen vertrouwde omgeving.
  </p>

  <p>
    Samen met een begeleider werk je aan je zelfstandigheid, het behouden van je
    eigen regie en het vinden van een passende structuur in je dagelijks leven.
    Daarbij is er aandacht voor wat goed gaat en waar je nog ondersteuning bij
    kunt gebruiken.
  </p>
</section>

<section data-teken>
  <h2>Samen werken aan jouw toekomst</h2>

  <p>
    Iedereen ontwikkelt zich in zijn eigen tempo. We sluiten aan bij waar jij
    staat en stimuleren je om het beste uit jezelf te halen. Zo werk je stap voor
    stap aan meer zelfstandigheid en regie over je eigen leven.
  </p>
</section>

<AanmeldBlok woonvorm="beschermd thuis" />
</main>

<style>
  /* Lijn tussen de secties na de intro, met lucht tot de kop eronder */
  main > section:nth-child(n + 2)::before {
    content: '';
    justify-self: stretch;
    height: 1.5rem;
    /* Lijn bovenaan die zich bij scrollen van links naar rechts tekent (--teken) */
    background: linear-gradient(var(--color-border), var(--color-border)) top left /
      calc(var(--teken, 1) * 100%) 1px no-repeat;
  }
</style>

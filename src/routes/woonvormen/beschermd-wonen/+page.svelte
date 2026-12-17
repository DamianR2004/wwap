<script>
  import Foto from '$lib/components/atoms/Foto.svelte';
  import Meta from '$lib/components/atoms/Meta.svelte';
  import Uitgelicht from '$lib/components/atoms/Uitgelicht.svelte';
  import AanmeldBlok from '$lib/components/organims/AanmeldBlok.svelte';
</script>

<Meta
  titel="Beschermd wonen"
  beschrijving="Beschermd wonen bij WWAP: een eigen kamer in een kleine woongroep, met begeleiding op maat voor jongvolwassenen van 18 tot en met 27 jaar."
/>

<main id="inhoud">
<section>
  <hgroup>
    <h1>Beschermd wonen</h1>
    <p>Een eigen plek, met ondersteuning die bij jou past.</p>
  </hgroup>

  <div>
    <p>
      Soms heb je extra ondersteuning nodig om zelfstandig te wonen en je weg te
      vinden in het dagelijks leven. Wij bieden beschermd wonen aan
      jongvolwassenen van 18 tot en met 27 jaar.
    </p>

    <p>
      Je hebt een eigen kamer en woont samen met maximaal vijf andere bewoners in
      een groepsvorm. Zo heb je je eigen plek en kun je tegelijkertijd
      samenleven, elkaar ontmoeten en van elkaar leren.
    </p>

    <p>
      WWAP biedt begeleiding aan jongvolwassenen met meervoudige problemen of
      complexe problematiek. Samen werken we aan jouw ontwikkeling,
      zelfstandigheid en toekomst.
    </p>
  </div>

  <Foto naam="kamer-met-fauteuil" voorrang />
</section>

<section data-teken>
  <h2>Hoe wij werken</h2>

  <p>
    Bij WWAP staat persoonlijke begeleiding centraal. Iedereen is anders en heeft
    eigen wensen, mogelijkheden en uitdagingen. Daarom bieden we begeleiding op
    maat, passend bij jouw situatie en hulpvragen.
  </p>

  <p>
    We stimuleren je om zelf keuzes te maken, verantwoordelijkheid te nemen en
    vaardigheden te ontwikkelen. Je leert steeds meer zelfstandig te doen,
    oplossingen te bedenken en je hulpvraag op een passende manier te stellen.
  </p>

  <p>
    Ook besteden we aandacht aan samenleven, sociale contacten en meedoen in de
    maatschappij.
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
        <strong>Financiën:</strong> omgaan met geld en overzicht houden over
        inkomsten en uitgaven.
      </span>
    </li>
    <li>
      <span>
        <strong>ADL (Algemene Dagelijkse Levensverrichtingen) en zelfzorg:</strong>
        persoonlijke verzorging en het onderhouden van je leefomgeving.
      </span>
    </li>
    <li>
      <span>
        <strong>Daginvulling:</strong> werken aan een passende invulling, zoals
        school, werk of stage.
      </span>
    </li>
    <li>
      <span>
        <strong>Plannen en organiseren:</strong> afspraken nakomen en structuur
        aanbrengen in je dagelijks leven.
      </span>
    </li>
    <li>
      <span>
        <strong>Sociale en emotionele ontwikkeling:</strong> omgaan met anderen,
        gevoelens en moeilijke situaties.
      </span>
    </li>
  </ul>

  <Uitgelicht>
    <strong>Maatwerk staat centraal.</strong> Samen kijken we welke ondersteuning
    jij nodig hebt om stappen vooruit te zetten.
  </Uitgelicht>
</section>

<section data-teken>
  <h2>Samen werken aan jouw toekomst</h2>

  <p>
    Iedereen ontwikkelt zich in zijn eigen tempo. We sluiten aan bij waar jij
    staat en stimuleren je om het beste uit jezelf te halen. Zo werk je stap voor
    stap aan meer zelfstandigheid en regie over je eigen leven.
  </p>
</section>

<AanmeldBlok woonvorm="beschermd wonen" />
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

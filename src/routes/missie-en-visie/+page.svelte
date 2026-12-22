<script>
  import Meta from '$lib/components/atoms/Meta.svelte';
</script>

<Meta
  titel="Missie en visie"
  beschrijving="WWAP begeleidt jongeren vanaf 18 jaar naar zelfstandigheid door wonen, werken en leren te combineren. Lees onze missie, visie en kernwaarden."
/>

<main id="inhoud">
<section>
  <h1>Missie en visie</h1>
</section>

<section>
  <h2>Missie</h2>

  <p>
    WWAP (Wonen en Werken aan Perspectief) is dé organisatie die jongeren vanaf
    18 jaar begeleidt naar zelfstandigheid door wonen, werken en leren op een
    unieke manier te combineren. Wij creëren een veilige, kleinschalige omgeving
    waarin jongeren niet alleen zichzelf kunnen ontwikkelen, maar ook actief
    bijdragen aan de gemeenschap. Met op maat gemaakte trajecten en een sterke
    verbinding met lokale partners bieden wij meer dan begeleiding: wij bieden
    blijvend perspectief.
  </p>
</section>

<section>
  <h2>Visie</h2>

  <p>
    Bij WWAP geloven we in een samenleving waarin jongeren niet aan de zijlijn
    staan, maar actief deelnemen en groeien. Onze visie draait om het bouwen van
    een sterk fundament voor jongeren, waarin zij betrokkenheid, veiligheid en
    onvoorwaardelijkheid ervaren. Dat zijn onze kernwaarden.
  </p>

  <ul aria-label="Onze kernwaarden">
    <li data-teken><span>Betrokkenheid</span></li>
    <li data-teken><span>Veiligheid</span></li>
    <li data-teken><span>Onvoorwaardelijkheid</span></li>
  </ul>

  <p>
    Wij bieden een omgeving waarin jongeren zichzelf kunnen ontwikkelen, met onze
    medewerkers in de bijrijdersstoel. De jongeren nemen de leiding, terwijl wij
    hen ondersteunen met advies, begeleiding en een vangnet. Dit eigenaarschap
    motiveert hen intrinsiek en helpt hen om persoonlijke doelen te behalen.
  </p>

  <p>
    Samen met partnerorganisaties en de lokale gemeenschap creëren we kansen en
    bruggen tussen jongeren en hun omgeving. Onze unieke aanpak, waarin
    kleinschaligheid en maatwerk centraal staan, maakt een duurzaam verschil.
    WWAP staat voor een toekomst waarin elke jongere, gesteund door een sterk
    netwerk, een betekenisvol en zelfstandig leven opbouwt.
  </p>
</section>
</main>

<style>
  /* Kernwaarden als drie tegels: onder elkaar tot laptop, daarna naast elkaar
     (geen 2+1-verdeling op tablet) */
  ul {
    list-style: none;
    padding: 0; /* UA-default neutraliseren */
    justify-self: stretch;
    gap: 1rem;
  }

  @media (min-width: 64rem) {
    ul {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  /* Tegel: oranje balk bovenaan, binnenruimte via lege grid-tracks */
  li {
    display: grid;
    grid-template-columns: 1.5rem minmax(0, 1fr) 1.5rem;
    grid-template-rows: 0.375rem 1.75rem auto 1.75rem;
    max-width: none;
    overflow: hidden;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 700;
    font-size: clamp(1.25rem, 1.1rem + 0.7vw, 1.625rem);
    line-height: 1.2;
    color: var(--color-petrol);
    hyphens: auto;
    background-color: var(--color-bg-subtle);
    border-radius: 0.75rem;
  }

  /* Oranje balk loopt bij scrollen van links naar rechts (--teken) */
  li::before {
    content: '';
    grid-column: 1 / -1;
    grid-row: 1;
    background-color: var(--color-orange);
    transform: scaleX(var(--teken, 1));
    transform-origin: left;
  }

  li > span {
    grid-column: 2;
    grid-row: 3;
  }
</style>

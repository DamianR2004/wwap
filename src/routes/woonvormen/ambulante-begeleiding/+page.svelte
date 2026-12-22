<script>
  import Foto from '$lib/components/atoms/Foto.svelte';
  import Meta from '$lib/components/atoms/Meta.svelte';
  import Uitgelicht from '$lib/components/atoms/Uitgelicht.svelte';
  import AanmeldBlok from '$lib/components/organims/AanmeldBlok.svelte';
</script>

<Meta
  titel="Ambulante begeleiding"
  beschrijving="Ambulante begeleiding bij WWAP: je woont zelfstandig en een begeleider helpt je thuis weer grip te krijgen op administratie, structuur en planning."
/>

<!--
  TODO: leeftijd ontbreekt. De klant wil op alle drie de woonvormpagina's de
  leeftijd vermelden, maar in de nieuwe tekst van Ambulante begeleiding staat
  er geen. Niet zelf invullen: navragen bij WWAP en dan toevoegen (ook op /aanmelden).
-->

<main id="inhoud">
<section>
  <hgroup>
    <h1>Ambulante begeleiding</h1>
    <p>Zelfstandig wonen, met ondersteuning die bij jou past.</p>
  </hgroup>

  <div>
    <p>
      Woon je zelfstandig, maar merk je dat sommige dingen zich blijven
      opstapelen? Misschien verlies je het overzicht in je administratie, geven
      afspraken spanning of lukt het niet om structuur in je dagelijks leven te
      houden.
    </p>

    <p>
      Bij WWAP bieden we ambulante begeleiding aan jongvolwassenen die
      ondersteuning kunnen gebruiken bij praktische en dagelijkse zaken. Een
      begeleider komt bij je thuis en helpt je om weer grip te krijgen op je
      leven. Daarbij kijken we niet alleen naar de praktische knelpunten, maar ook
      naar de achterliggende oorzaken.
    </p>
  </div>

  <Foto naam="agenda-notitieboek" voorrang />
</section>

<section data-teken>
  <h2>Voor wie?</h2>

  <p>
    Ambulante begeleiding is bedoeld voor jongvolwassenen die zelfstandig wonen en
    op bepaalde gebieden ondersteuning nodig hebben. Je hoeft hiervoor niet te
    verhuizen. De begeleiding vindt plaats in je eigen vertrouwde omgeving en
    sluit aan bij jouw persoonlijke situatie.
  </p>
</section>

<section data-teken>
  <h2>Hoe wij werken</h2>

  <p>
    Bij WWAP staat persoonlijke begeleiding centraal. We beginnen bij wat voor
    jou belangrijk is. Samen kijken we waar je tegenaan loopt, wat je wilt
    veranderen en wat al goed gaat.
  </p>

  <p>
    De begeleiding vindt plaats op geplande momenten. Samen werken we aan
    haalbare stappen die je helpen om meer overzicht, structuur en
    zelfstandigheid te ontwikkelen. Dit kan gaan om administratie, financiën of
    daginvulling, maar ook om het voorbereiden van afspraken, grenzen aangeven of
    hulp leren vragen.
  </p>

  <p>
    We kijken verder dan alleen de dagelijkse problemen en besteden aandacht aan
    wat daarachter zit. Zo werken we samen aan duurzame verandering en het
    versterken van jouw eigen regie.
  </p>
</section>

<section data-teken>
  <h2>Wat kun je verwachten?</h2>

  <p>
    Je krijgt praktische ondersteuning bij verschillende leefgebieden, afgestemd
    op jouw persoonlijke behoeften en doelen. Denk hierbij aan:
  </p>

  <ul>
    <li>
      <span>
        <strong>Financiën en administratie:</strong> overzicht creëren en leren om
        zaken zelfstandig te regelen.
      </span>
    </li>
    <li>
      <span>
        <strong>Structuur en planning:</strong> afspraken nakomen en ritme
        aanbrengen in je dagelijks leven.
      </span>
    </li>
    <li>
      <span>
        <strong>Praktische zaken:</strong> ondersteuning bij dagelijkse taken en
        regelzaken.
      </span>
    </li>
    <li>
      <span>
        <strong>Persoonlijke ontwikkeling:</strong> werken aan zelfvertrouwen,
        zelfstandigheid en het omgaan met uitdagingen.
      </span>
    </li>
  </ul>

  <Uitgelicht>
    <strong>Maatwerk staat centraal.</strong> Samen kijken we welke ondersteuning
    jij nodig hebt om verder te groeien en zelfstandig te kunnen blijven wonen.
  </Uitgelicht>
</section>

<section data-teken>
  <h2>Ambulante doorstroom</h2>

  <p>
    Soms is er behoefte aan een tussenstap richting zelfstandig wonen. Daarom
    biedt WWAP ook ambulante doorstroom aan. Hiervoor beschikken we over zeven
    studio's in het centrum van Ede. Vanuit deze woonplek kun je met begeleiding
    verder werken aan je zelfstandigheid en de volgende stap naar zelfstandig
    wonen.
  </p>
</section>

<AanmeldBlok woonvorm="ambulante begeleiding" />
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

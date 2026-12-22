<script>
  import Meta from '$lib/components/atoms/Meta.svelte';
</script>

<Meta
  titel="Kwaliteit"
  beschrijving="WWAP is HKZ-gecertificeerd voor Zorg en Welzijn (Kiwa). Lees hoe we onze begeleiding toetsen, verbeteren en jongeren laten meedenken."
/>

<main id="inhoud">
<section>
  <h1>Kwaliteit bij WWAP</h1>

  <p>
    Jongeren moeten kunnen rekenen op goede, veilige en betrouwbare begeleiding.
    Daarom vinden we kwaliteit bij WWAP belangrijk. We willen voldoen aan de
    kwaliteitseisen, en we werken er elke dag aan dat onze begeleiding past bij
    wat jongeren nodig hebben en wat ze kunnen.
  </p>
</section>

<section data-teken>
  <h2>HKZ-gecertificeerd</h2>

  <p>
    WWAP is HKZ-gecertificeerd voor Zorg en Welzijn. Kiwa heeft het certificaat
    afgegeven. Het HKZ-certificaat laat zien dat WWAP de kwaliteit van de
    begeleiding aantoonbaar heeft georganiseerd: afspraken, werkwijzen en
    verbeterprocessen zijn vastgelegd en worden onafhankelijk getoetst door Kiwa.
  </p>
</section>

<section data-teken>
  <h2>Wat betekent het HKZ-certificaat?</h2>

  <p>
    Een HKZ-certificaat laat zien dat een organisatie haar kwaliteit goed heeft
    ingericht. Er zijn duidelijke afspraken over hoe we werken, risico's worden in
    beeld gebracht en signalen en klachten krijgen een vervolg. Een onafhankelijke
    certificerende instelling, in ons geval Kiwa, toetst dit regelmatig.
  </p>

  <p>
    Het certificaat is voor ons een basis, geen eindpunt. Of onze begeleiding
    echt goed is, merken jongeren in de dagelijkse praktijk. Daarom houden we elk
    jaar een klanttevredenheidsonderzoek. Jongeren vertellen ons daarin wat goed
    gaat en wat beter kan, en die uitkomsten gebruiken we om onze begeleiding
    verder te verbeteren.
  </p>
</section>

<section data-teken>
  <h2>Blijven leren en verbeteren</h2>

  <p>
    Kwaliteit is voor ons een doorlopend proces. We evalueren onze werkwijze,
    doen interne audits en houden elk jaar een klanttevredenheidsonderzoek onder
    onze jongeren. Ook de ervaringen van hun netwerk en van onze medewerkers
    wegen mee.
  </p>

  <p>
    Als iets beter kan, pakken we dat op. We zorgen er ook voor dat afgesproken
    verbeteringen in de praktijk worden doorgevoerd.
  </p>

  <p>
    Ook als team blijven we leren. Onze begeleiders nemen deel aan intervisie en
    supervisie, we organiseren teamdagen en volgen scholingen die aansluiten bij
    ons werk. Een groot deel van onze begeleiders is daarnaast professioneel
    geregistreerd, bijvoorbeeld bij SKJ.
  </p>
</section>

<section data-teken>
  <h2>Jongeren denken mee</h2>

  <p>
    Jongeren hebben een stem in hoe WWAP werkt. Daarvoor hebben we een
    cliëntenraad en hoofdbewoners. Twee keer per jaar spreken we met hen over wat
    goed gaat, wat beter kan en wat er speelt op de woonvestigingen. Wat zij
    inbrengen, nemen we mee in onze verbeteringen.
  </p>
</section>

<section data-teken>
  <h2>Goede begeleiding begint bij mensen</h2>

  <p>
    Procedures en afspraken zijn belangrijk, maar uiteindelijk draait kwaliteit
    om de jongeren voor wie we het doen. We bieden begeleiding die past bij hun
    persoonlijke situatie, met vertrouwen, verbinding, maatwerk en zelfstandigheid
    als basis. We staan naast de jongere, kijken naar wat wél kan en blijven ons
    ontwikkelen.
  </p>
</section>

<section data-teken>
  <h2>Wij maken het verschil. Ook in kwaliteit.</h2>

  <p>
    Gaat er toch iets niet goed? Dan kunnen jongeren en andere betrokkenen
    gebruikmaken van onze klachtenregeling. Zie hiervoor de pagina
    <a href="/klachten">Klachten</a>.
  </p>

  <picture>
    <source type="image/avif" srcset="/images/keurmerk-iso-9001-hkz.avif" />
    <img
      src="/images/keurmerk-iso-9001-hkz.webp"
      alt="Keurmerk ISO 9001 HKZ"
      width="480"
      height="403"
      loading="lazy"
      decoding="async"
    />
  </picture>
</section>
</main>

<style>
  /* Lijn tussen de secties, met lucht tot de kop eronder (zoals de woonvormpagina's) */
  main > section + section::before {
    content: '';
    justify-self: stretch;
    height: 1.5rem;
    /* Lijn bovenaan die zich bij scrollen van links naar rechts tekent (--teken) */
    background: linear-gradient(var(--color-border), var(--color-border)) top left /
      calc(var(--teken, 1) * 100%) 1px no-repeat;
  }

  /* Keurmerk onderaan: bestand is 480 px breed, dus scherp op retina */
  picture > img {
    width: 12rem;
  }
</style>

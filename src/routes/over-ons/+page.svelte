<script>
  import Meta from '$lib/components/atoms/Meta.svelte';
  import Placeholder from '$lib/components/atoms/Placeholder.svelte';

  let { data } = $props();
</script>

<Meta
  titel="Over ons"
  beschrijving="Oprichter Remco Verschuur vertelt waarom hij WWAP begon: minder denken vanuit systemen, meer kijken naar de mens die tegenover je zit."
/>

<main id="inhoud">
<section>
  <h1>Een persoonlijke blik op WWAP</h1>

  {#if data.foto}
    <picture>
      <source type="image/webp" srcset={data.foto.webp} sizes="(min-width: 64rem) 22rem, 20rem" />
      <img
        src={data.foto.src}
        srcset={data.foto.jpg}
        sizes="(min-width: 64rem) 22rem, 20rem"
        alt="Remco Verschuur, oprichter en algemeen directeur van WWAP"
        width="480"
        height="480"
        decoding="async"
      />
    </picture>
  {:else}
    <!-- Alleen als Sanity onbereikbaar is of de foto ontbreekt -->
    <Placeholder label="Foto Remco Verschuur" verhouding="1 / 1" />
  {/if}

  <div>
    <p>
      Na jarenlang met veel plezier in verschillende management- en
      directiefuncties binnen de zorg te hebben gewerkt, groeide bij mij de
      overtuiging dat het ook anders moest kunnen. Minder denken vanuit systemen
      en structuren, maar vooral kijken naar de mens die tegenover je zit. Wat
      heeft iemand écht nodig om verder te komen? Vanuit die overtuiging heb ik
      WWAP eind 2018 opgericht.
    </p>

    <p>
      Ik geloof oprecht dat ieder mens ertoe doet, ongeacht zijn achtergrond, de
      keuzes die hij heeft gemaakt of de situatie waarin hij terecht is gekomen.
      Juist wanneer iemand zelf het vertrouwen in de toekomst is kwijtgeraakt,
      moeten er mensen zijn die in hem blijven geloven. Niet opgeven als het
      ingewikkeld wordt, maar naast iemand blijven staan. Dat is voor mij de
      essentie van goede zorg.
    </p>

    <p>
      Ik heb altijd een zwak gehad voor mensen voor wie het leven niet
      vanzelfsprekend verloopt. Vanuit die betrokkenheid ben ik in 2024 vanuit
      WWAP naar Brazilië afgereisd, waar we aan de slag zijn gegaan met een
      initiatief om kansarme jongeren een beter toekomstperspectief te bieden.
    </p>

    <p>
      Wie mij een beetje kent, weet dat stilzitten niet mijn grootste talent is.
      Ik krijg energie van ondernemen, nieuwe ideeën, mooie ontmoetingen en het
      ontdekken van mogelijkheden waar anderen misschien vooral uitdagingen zien.
    </p>
  </div>
</section>

<section data-teken>
  <h2>Een nieuwe fase</h2>

  <p>
    Als bestuurder en initiatiefnemer is er voor mij inmiddels een nieuwe fase
    aangebroken. Waar ik jarenlang nauw betrokken ben geweest bij vrijwel alle
    ontwikkelingen binnen WWAP, beweeg ik mij steeds meer naar de achtergrond.
    Ik heb mooie en deskundige mensen om mij heen verzameld, aan wie ik met
    vertrouwen steeds meer verantwoordelijkheid overdraag.
  </p>

  <p>
    Loslaten is voor iemand als ik niet altijd even gemakkelijk. Daar ben ik
    eerlijk in. WWAP is immers iets waarin ik een groot deel van mijzelf heb
    gelegd. Juist daarom ben ik bewust bezig met het overdragen van het DNA van
    WWAP. Niet alleen in wat we doen, maar vooral in waarom we het doen. De
    persoonlijke <strong>betrokkenheid</strong>, de
    <strong>onvoorwaardelijkheid</strong>, de <strong>veiligheid</strong>, het
    buiten de gebaande paden durven denken en het blijven geloven in mensen.
  </p>

  <p>
    Mijn mensen hoeven daarbij geen kopie van mij te worden. Integendeel, ik hoop
    juist dat zij vanuit hun eigen kwaliteiten en persoonlijkheden WWAP verder
    brengen. Mijn rol verandert, maar mijn betrokkenheid en bevlogenheid blijven.
  </p>
</section>

<section data-teken>
  <h2>De mensen achter WWAP</h2>

  <p>
    Als ik ergens trots op ben, dan zijn het wel de mensen die iedere dag
    opnieuw kleur geven aan onze organisatie. Stuk voor stuk mensen met hun eigen
    talenten, deskundigheid en persoonlijkheid, die verder kijken dan een
    dossier, diagnose of indicatie.
  </p>

  <p>
    Ik zie met hoeveel geduld, creativiteit en oprechte betrokkenheid onze
    medewerkers het verschil maken. Soms in een goed gesprek, soms door een
    duidelijke grens te stellen en soms door samen een kleine overwinning te
    vieren. Ook de collega's achter de schermen leveren hieraan een onmisbare
    bijdrage.
  </p>

  <p>
    Ik heb WWAP ooit opgericht, maar het zijn onze medewerkers die iedere dag
    opnieuw waarmaken waarvoor ik het heb opgericht. Het doet mij goed om te zien
    hoe zij verantwoordelijkheid nemen, elkaar versterken en met elkaar
    vormgeven aan de toekomst van WWAP.
  </p>
</section>

<section data-teken>
  <h2>Een plek om te groeien</h2>

  <p>
    Voor onze huidige en toekomstige jongvolwassenen wil ik dat WWAP een plek is
    waar je jezelf mag zijn. Waar je verleden niet bepalend hoeft te zijn voor je
    toekomst en waar we vooral kijken naar wie je bent, wat je kunt en wie je nog
    zou kunnen worden.
  </p>

  <p>
    Bij ons hoef je niet alles op orde te hebben. Er is ruimte om fouten te
    maken, opnieuw te beginnen en in je eigen tempo stappen te zetten.
    Tegelijkertijd dagen we je uit om verantwoordelijkheid te nemen, je talenten
    te ontdekken en steeds zelfstandiger te worden.
  </p>

  <p>
    Of het nu gaat om een veilige woonomgeving, ondersteuning in het dagelijks
    leven, sociale contacten, werk of opleiding: onze cliënten mogen rekenen op
    persoonlijke en deskundige begeleiding, eerlijkheid, duidelijkheid en mensen
    die oprecht naast hen staan.
  </p>

  <p>
    Ik gun onze jongvolwassenen zoveel meer dan alleen een veilige woonplek. Ik
    gun hun het gevoel ergens bij te horen, vertrouwen in zichzelf en de
    mogelijkheid om met trots naar hun eigen toekomst te kijken.
  </p>
</section>

<section data-teken>
  <h2>Met vertrouwen naar de toekomst</h2>

  <p>
    De komende jaren blijven we inzetten op passende woonvormen, de ontwikkeling
    van onze ambulante begeleiding en meer mogelijkheden op het gebied van werk,
    opleiding en daginvulling. Daarbij zoeken we nadrukkelijk de samenwerking met
    gemeenten, ondernemers en andere maatschappelijke organisaties.
  </p>

  <p>
    Ook blijven we investeren in onze medewerkers. Ik wil dat zij zich
    gewaardeerd voelen, ruimte krijgen om zich te ontwikkelen en het vertrouwen
    ervaren om vanuit hun professionaliteit te doen wat nodig is. Goede zorg
    begint wat mij betreft ook bij goed zorgen voor elkaar.
  </p>

  <p>
    Ik ben trots op wat we samen hebben opgebouwd. Wat ooit vanuit mijn
    persoonlijke overtuiging is ontstaan, wordt inmiddels door zoveel anderen
    gedragen. Dat geeft mij vertrouwen in de toekomst.
  </p>

  <p>
    Hoe WWAP zich ook verder ontwikkelt, laten we vooral blijven wie we zijn.
    Kleinschalig, persoonlijk, betrokken en eigenzinnig. Met beide benen op de
    grond, ruimte voor ondernemerschap en natuurlijk een gezonde dosis humor.
    Zorg is immers serieus werk, maar dat betekent niet dat we onszelf altijd zo
    serieus hoeven te nemen!
  </p>

  <p>
    Ik hoop dat we met elkaar nog jarenlang van betekenis mogen zijn en nog veel
    jongvolwassenen een vernieuwd perspectief mogen bieden. Niet door hun
    toekomst voor hen te bepalen, maar door hen te helpen hun eigen toekomst vorm
    te geven.
  </p>

  <p>Want uiteindelijk is dát waarvoor ik WWAP ooit ben begonnen.</p>

  <p data-teken><em>Remco Verschuur – Oprichter en algemeen directeur WWAP</em></p>
</section>
</main>

<style>
  /* Persoonlijk verhaal: rustig, met een dunne lijn tussen de hoofdstukken */
  main > section + section::before {
    content: '';
    justify-self: stretch;
    height: 1.5rem;
    /* Lijn bovenaan die zich bij scrollen van links naar rechts tekent (--teken) */
    background: linear-gradient(var(--color-border), var(--color-border)) top left /
      calc(var(--teken, 1) * 100%) 1px no-repeat;
  }

  /* Portret (vierkant, zoals op de teampagina): niet over de volle breedte op mobiel */
  main > section:first-child > :is(picture, :global([aria-hidden='true'])) {
    justify-self: start;
    width: min(100%, 20rem);
  }

  main > section:first-child > picture img {
    width: 100%;
    border-radius: 0.5rem;
  }

  /* Ondertekening als handtekening: oranje streep erboven */
  p:has(> em:only-child) {
    display: grid;
    grid-template-rows: 3px 1rem auto;
    font-size: 1.125rem;
    color: var(--color-petrol);
  }

  /* Streep tekent zich bij scrollen van links naar rechts (--teken) */
  p:has(> em:only-child)::before {
    content: '';
    width: 3rem;
    background-color: var(--color-orange);
    border-radius: 999px;
    transform: scaleX(var(--teken, 1));
    transform-origin: left;
  }

  p:has(> em:only-child) > em {
    grid-row: 3;
  }

  /* Vanaf laptop: tekst links, portret rechts */
  @media (min-width: 64rem) {
    /* Eigen opmaak: niet de globale intro-met-foto (die centreert de tekst
       verticaal naast de foto, wat bij deze lange intro gaten geeft) */
    main > section:first-child {
      grid-template-columns: minmax(0, 1fr) 22rem;
      grid-template-rows: auto 1fr;
      column-gap: 4rem;
    }

    main > section:first-child::before,
    main > section:first-child::after {
      content: none;
    }

    main > section:first-child > h1,
    main > section:first-child > div {
      grid-column: 1;
    }

    main > section:first-child > :is(picture, :global([aria-hidden='true'])) {
      align-self: start;
      grid-column: 2;
      grid-row: 1 / span 2;
      width: 100%;
    }
  }
</style>

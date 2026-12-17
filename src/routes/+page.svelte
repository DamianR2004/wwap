<script>
  import Foto from '$lib/components/atoms/Foto.svelte';
  import Meta from '$lib/components/atoms/Meta.svelte';
</script>

<Meta
  titel="Wonen en Werken aan Perspectief"
  beschrijving="WWAP begeleidt jongvolwassenen vanaf 18 jaar naar zelfstandigheid, met een veilige thuisbasis, persoonlijke begeleiding en oog voor jouw doelen."
/>

<main id="inhoud">
<section>
  <h1>Wonen en Werken aan Perspectief</h1>

  <div>
    <p>
      Iedere jongvolwassene verdient een plek waar hij of zij zich veilig voelt,
      zichzelf kan ontwikkelen en kan werken aan een toekomst. Soms gaat dat
      vanzelf, soms is daar ondersteuning en begeleiding bij nodig.
    </p>

    <p>
      Bij WWAP bouwen we samen aan jouw toekomst: met een veilige thuisbasis,
      persoonlijke begeleiding en oog voor jouw mogelijkheden, wensen en doelen.
      We bieden begeleiding op maat en denken mee over wat nodig is om stappen
      vooruit te zetten.
    </p>

    <p>
      Of het nu gaat om wonen, werk, school of therapie: we kijken naar het
      totaalplaatje. We werken graag samen met andere professionals om de juiste
      ondersteuning te bieden. Dankzij de korte lijnen binnen onze organisatie
      kunnen we snel schakelen en maatwerk bieden.
    </p>

    <p>
      We blijven naast je staan, ook wanneer het even tegenzit. Want ontwikkelen
      gaat met vallen en opstaan. Of je nu grote of kleine stappen zet, we doen
      het samen, op jouw tempo en op een manier die voor jou haalbaar is.
    </p>
  </div>

  <Foto naam="bospad-zonlicht" voorrang />
</section>

<section>
  <h2>Wat wij bieden</h2>
  <section>
    <Foto naam="kamer-met-fauteuil" sizes="(min-width: 64rem) 26rem, 90vw" />
    <h3>Beschermd wonen</h3>
    <p>
      Een eigen veilige plek in een kleine woongroep, met begeleiding dag en
      nacht dichtbij. Voor jongvolwassenen van 18 tot en met 27 jaar die extra
      ondersteuning nodig hebben om zelfstandig te leren wonen.
    </p>

    <a href="/woonvormen/beschermd-wonen">Ontdek hoe beschermd wonen eruitziet</a>
  </section>
  <section>
    <Foto naam="woonkamer-bank" sizes="(min-width: 64rem) 26rem, 90vw" />
    <h3>Beschermd thuis</h3>
    <p>
      Een eigen kamer op een van onze locaties, of begeleiding in je eigen huis.
      Voor jongvolwassenen die steeds zelfstandiger worden en nog ondersteuning
      nodig hebben, met 24/7 bereikbaarheid voor hulp.
    </p>

    <a href="/woonvormen/beschermd-thuis">Ontdek wat beschermd thuis kan bieden</a>
  </section>
  <section>
    <Foto naam="agenda-notitieboek" sizes="(min-width: 64rem) 26rem, 90vw" />
    <h3>Ambulante begeleiding</h3>
    <p>
      Je woont zelfstandig en krijgt op geplande momenten begeleiding bij jou
      thuis. Samen werk je aan overzicht, structuur en zelfstandigheid.
    </p>

    <a href="/woonvormen/ambulante-begeleiding">Lees hoe ambulante begeleiding werkt</a>
  </section>
</section>

<section>
  <h2>Over WWAP</h2>

  <Foto naam="samen-in-het-veld" />

  <div>
    <p>
      WWAP is ontstaan uit een persoonlijke overtuiging van oprichter Remco
      Verschuur. Na jaren in de zorg wilde hij minder vanuit systemen werken en
      meer kijken naar de mens die tegenover je zit. Wat heeft iemand écht nodig
      om verder te komen? Die vraag staat nog altijd centraal, nu gedragen door
      een heel team.
    </p>

    <a href="/over-ons">Lees het verhaal van Remco</a>
  </div>
</section>

<!--
  "Onze woonvestigingen" staat tijdelijk niet op de homepage: wat ermee gebeurt
  volgt nog (klant). Niet verwijderen. Let op: /woonvestigingen stuurt nu door
  naar /aanmelden.

<section>
  <h2>Onze woonvestigingen</h2>
  <p>
    Onze woonvestigingen staan in Ede, Wageningen en Lunteren. We werken
    kleinschalig, zodat jongeren en begeleiders elkaar kennen en er ruimte is
    voor persoonlijke aandacht en snel overleg wanneer dat nodig is.
  </p>

  <a href="/woonvestigingen">Bekijk waar je bij WWAP kunt wonen</a>
</section>
-->

<section>
  <h2>Kennismaken met WWAP</h2>

  <Foto naam="plant-in-handen" />
  <p>
    Wil je weten wat WWAP voor jou, je kind of iemand die je begeleidt kan
    betekenen? Neem dan gerust contact met ons op. We luisteren naar wat er
    speelt, stellen vragen en bekijken samen welke ondersteuning passend is. Ook
    als je nog niet precies weet wat er nodig is.
  </p>

  <a href="/contact">Neem contact op</a>
</section>
</main>

<style>
  /* Wat wij bieden: drie kaarten (vanaf laptop naast elkaar) */
  section:has(> section + section) {
    justify-items: stretch;
    gap: 2rem;
  }

  /* Rijen: foto, kop, tekst (rekt op), link, lege rij. Zo staan de links
     bij kaarten met verschillende tekstlengtes op dezelfde hoogte. */
  section:has(> section + section) > section {
    grid-template-columns: 1.5rem 1fr 1.5rem;
    grid-template-rows: auto auto 1fr auto 0;
    overflow: hidden;
    background-color: var(--color-bg-subtle);
    border-radius: 0.75rem;
  }

  section:has(> section + section) > section > *,
  section:has(> section + section) > section::after {
    grid-column: 2;
  }

  /* Lege rij onderaan: binnenruimte zonder padding */
  section:has(> section + section) > section::after {
    content: '';
  }

  section:has(> section + section) > section > :global(picture) {
    grid-column: 1 / -1;
    border-radius: 0; /* kaart rondt zelf af (ook bij de parallax-afsnijding) */
  }

  section:has(> section + section) > section > :global(picture img) {
    border-radius: 0;
  }

  @media (min-width: 64rem) {
    section:has(> section + section) {
      grid-template-columns: repeat(3, 1fr);
    }

    section:has(> section + section) > h2 {
      grid-column: 1 / -1;
    }

    /* Over WWAP: foto links, tekst rechts */
    main > section:not(:first-child):has(> :global(picture)):has(> div) {
      grid-template-columns: 1fr 1fr;
      column-gap: 4rem;
      row-gap: 1.5rem;
    }

    main > section:not(:first-child):has(> :global(picture)):has(> div) > :global(picture) {
      grid-column: 1;
      grid-row: 1 / span 2;
      align-self: center;
    }

    main > section:not(:first-child):has(> :global(picture)):has(> div) > h2 {
      grid-column: 2;
      grid-row: 1;
      align-self: end;
    }

    main > section:not(:first-child):has(> :global(picture)):has(> div) > div {
      grid-column: 2;
      grid-row: 2;
    }

    /* Kennismaken: tekst links, foto rechts, tekst verticaal gecentreerd */
    main > section:last-child:has(> :global(picture)) {
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr auto auto auto 1fr;
      column-gap: 4rem;
    }

    main > section:last-child:has(> :global(picture))::before,
    main > section:last-child:has(> :global(picture))::after {
      content: '';
    }

    main > section:last-child:has(> :global(picture)) > *,
    main > section:last-child:has(> :global(picture))::before,
    main > section:last-child:has(> :global(picture))::after {
      grid-column: 1;
    }

    main > section:last-child:has(> :global(picture)) > :global(picture) {
      grid-column: 2;
      grid-row: 1 / -1;
      align-self: center;
    }
  }
</style>

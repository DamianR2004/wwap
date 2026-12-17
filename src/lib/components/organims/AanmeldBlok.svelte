<script>
  /*
    Afsluitend blok op de woonvormpagina's, met knop naar /aanmelden.
    woonvorm  in kleine letters, zoals in de lopende tekst: 'beschermd wonen'
  */
  let { woonvorm } = $props();
</script>

<section data-teken>
  <h2>Aanmelden</h2>

  <p>
    Wil je je aanmelden voor {woonvorm}, of wil je als professional iemand
    aanmelden? Op onze pagina Aanmelden lees je hoe dat werkt.
  </p>

  <a href="/aanmelden">Aanmelden</a>
</section>

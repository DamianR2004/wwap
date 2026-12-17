<script>
  /*
    Uitgelicht zinnetje, zoals "Maatwerk staat centraal." op de woonvormpagina's.
    Oranje balk links; de ruimte tussen balk en tekst is een lege grid-kolom.
  */
  let { children } = $props();
</script>

<p data-teken><span>{@render children()}</span></p>

<style>
  p {
    display: grid;
    grid-template-columns: 0.25rem 1.25rem minmax(0, 1fr);
    font-size: 1.125rem;
  }

  /* Balk groeit bij scrollen van boven naar beneden (--teken, zie +layout.svelte) */
  p::before {
    content: '';
    background-color: var(--color-orange);
    border-radius: 999px;
    transform: scaleY(var(--teken, 1));
    transform-origin: top;
  }

  span {
    grid-column: 3;
  }

  p :global(strong) {
    color: var(--color-petrol);
  }
</style>

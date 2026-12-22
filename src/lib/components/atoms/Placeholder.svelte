<script>
  /*
    Tijdelijke plek voor beeld dat WWAP nog aanlevert (foto's, logo's).
    Zelfde verhouding als het uiteindelijke beeld, zodat de layout straks
    niet verspringt. Vervangen door <Foto> of een <img> zodra het beeld er is.

    label       korte tekst in het vlak, bijv. 'Foto Remco volgt'
    verhouding  CSS aspect-ratio, standaard 3 / 2 (zoals <Foto>)
  */
  let { label = 'Foto volgt', verhouding = '3 / 2' } = $props();
</script>

<!-- TODO: placeholder vervangen door het echte beeld -->
<div aria-hidden="true" style:aspect-ratio={verhouding}>{label}</div>

<style>
  div {
    justify-self: stretch;
    display: grid;
    place-items: center;
    text-align: center;
    font-size: 0.875rem;
    color: var(--color-petrol);
    background-color: var(--color-bg-subtle);
    border: 1px dashed var(--color-border);
    border-radius: 0.5rem;
  }
</style>

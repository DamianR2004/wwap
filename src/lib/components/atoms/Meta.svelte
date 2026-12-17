<script>
  /*
    Paginatitel ("Paginanaam | WWAP") en meta description voor zoekmachines.
    titel         paginanaam, zonder "| WWAP"
    beschrijving  max. ~155 tekens
  */
  let { titel, beschrijving } = $props();
</script>

<svelte:head>
  <title>{titel} | WWAP</title>
  {#if beschrijving}
    <meta name="description" content={beschrijving} />
  {/if}
</svelte:head>

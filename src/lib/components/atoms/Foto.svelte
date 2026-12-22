<script>
  /*
    Foto uit /static/images, gemaakt in 800 en 1600 px breed (3:2).
    webp voor browsers die het kennen, jpg als fallback.

    naam      bestandsnaam zonder breedte/extensie, bijv. 'bospad-zonlicht'
    alt       '' voor sfeerbeeld (decoratief), anders een beschrijving
    voorrang  true voor de foto boven de vouw: direct laden i.p.v. lazy
    sizes     weergavebreedte; standaard een halve kolom vanaf laptop
  */
  let { naam, alt = '', voorrang = false, sizes = '(min-width: 64rem) 40rem, 90vw' } = $props();
  const set = (ext) => `/images/${naam}-800.${ext} 800w, /images/${naam}-1600.${ext} 1600w`;
</script>

<picture>
  <source type="image/webp" srcset={set('webp')} {sizes} />
  <img
    src="/images/{naam}-800.jpg"
    srcset={set('jpg')}
    {sizes}
    {alt}
    width="1600"
    height="1067"
    loading={voorrang ? 'eager' : 'lazy'}
    fetchpriority={voorrang ? 'high' : 'auto'}
    decoding="async"
  />
</picture>

<style>
  picture {
    justify-self: stretch;
    max-width: 56rem;
  }

  img {
    width: 100%;
    border-radius: 0.5rem;
  }

  /*
    Subtiele parallax: de foto schuift een paar procent mee tijdens het scrollen.
    Alleen CSS (scroll-driven animation). Browsers zonder ondersteuning en
    'minder beweging' tonen de foto gewoon stil. De picture snijdt af (overflow: clip),
    de foto is iets vergroot zodat er geen randen zichtbaar worden.
  */
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      picture {
        display: block;
        /* clip i.p.v. hidden: hidden maakt van picture een scroll-container,
           waardoor view() niet meer de pagina-scroll volgt */
        overflow: clip;
        border-radius: 0.5rem;
      }

      img {
        scale: 1.1;
        animation: parallax linear both;
        animation-timeline: view();
      }
    }
  }

  @keyframes parallax {
    from {
      translate: 0 -4%;
    }

    to {
      translate: 0 4%;
    }
  }
</style>

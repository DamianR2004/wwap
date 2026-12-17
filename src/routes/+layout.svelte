<script>
  import favicon from '$lib/assets/favicon.svg';
  import '../global.css';
  import { page } from '$app/state';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import Header from '$lib/components/organims/Header.svelte';
  import Footer from '$lib/components/organims/Footer.svelte';

  let { children } = $props();

  $effect(() => {
    page.url.pathname;

    // Alleen in de browser registreren: ScrollTrigger heeft window nodig ($effect draait niet op de server)
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // clearProps alleen op wat hier geanimeerd wordt: zo blijven --teken en --stip
      // (zie hieronder) staan, die door andere tweens op hetzelfde element worden gezet
      const sections = document.querySelectorAll('main section');

      sections.forEach((section) => {
        gsap.from(section, {
          y: 16,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true
          }
        });
      });

      /*
        Lijsten met een vet label ("Financiën: ..."): eerst popt het oranje
        bolletje (--stip, zie global.css), daarna schuift de tekst in. Item na item.
      */
      const labelLijsten = document.querySelectorAll('main ul:has(> li > span > strong:first-child)');

      labelLijsten.forEach((list) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: list, start: 'top 85%', once: true }
        });

        list.querySelectorAll(':scope > li').forEach((li, i) => {
          const at = i * 0.15;
          tl.fromTo(li, { '--stip': 0 }, { '--stip': 1, duration: 0.35, ease: 'back.out(3)' }, at);
          tl.from(
            li.querySelector(':scope > span'),
            { x: -12, opacity: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform,opacity' },
            at + 0.12
          );
        });
      });

      const lists = document.querySelectorAll('main ul, main ol');

      lists.forEach((list) => {
        // Label-lijsten hebben hun eigen animatie (hierboven)
        if (list.matches(':has(> li > span > strong:first-child)')) return;

        const listItems = list.querySelectorAll(':scope > li');

        if (listItems.length > 0) {
          // Per rij: items met dezelfde bovenkant staan in één rij van het raster
          // (4 op desktop, 2 op mobiel, 1 bij een gewone lijst). Elke rij krijgt een
          // eigen trigger, zodat je bij iedere rij de stagger ziet als hij in beeld scrolt.
          const rijen = new Map();

          listItems.forEach((li) => {
            const top = Math.round(li.offsetTop);
            if (!rijen.has(top)) rijen.set(top, []);
            rijen.get(top).push(li);
          });

          rijen.forEach((rij) => {
            gsap.from(rij, {
              y: 24,
              opacity: 0,
              duration: 0.6,
              ease: 'power3.out',
              stagger: 0.12,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: rij[0],
                start: 'top 85%',
                once: true
              }
            });
          });
        }
      });

      /*
        Oranje accenten en scheidingslijnen die zich "tekenen" bij scrollen.
        Elementen met data-teken gebruiken in hun CSS var(--teken, 1) voor de
        lengte van de lijn; zonder JavaScript of animatie staat die dus op 1.
      */
      document.querySelectorAll('main [data-teken]').forEach((el) => {
        gsap.fromTo(
          el,
          { '--teken': 0 },
          {
            '--teken': 1,
            duration: 0.9,
            delay: 0.15,
            ease: 'power2.inOut',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true }
          }
        );
      });
    });

    return () => {
      mm.revert();
    };
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

{#key page.url.pathname}
  <Header />
{/key}

{@render children()}

<Footer />

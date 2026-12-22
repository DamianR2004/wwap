import { sanity, afdelingen, schoon, fotoSets } from '$lib/server/sanity';


export async function load() {
  // Is Sanity onbereikbaar (bijv. geen internet), dan toont de pagina een melding i.p.v. een 500
  let leden;
  try {
    // Gesorteerd op afdeling, daarbinnen op naam (de volgorde van de groepen wordt hieronder bepaald)
    leden = await sanity.fetch(`
    *[_type == "teamMember"] | order(department asc, name asc) {
      _id,
      name,
      role,
      department,
      email,
      phone,
      image
    }
  `);
  } catch (fout) {
    console.error('Teamleden ophalen uit Sanity mislukt:', fout);
    return { groepen: [], onbereikbaar: true };
  }

  // Groeperen per afdeling, in omgekeerde volgorde van de afdelingenlijst:
  // Begeleiding, Administratie, Management, Directie (wens klant)
  const groepen = Object.entries(afdelingen)
    .reverse()
    .map(([waarde, naam]) => ({
      naam,
      leden: leden
        .filter((lid) => lid.department === waarde)
        .map((lid) => ({
          id: lid._id,
          naam: schoon(lid.name),
          functie: schoon(lid.role),
          email: schoon(lid.email),
          telefoon: schoon(lid.phone),
          foto: lid.image?.asset ? fotoSets(lid.image) : null
        }))
        .sort((a, b) => a.naam.localeCompare(b.naam, 'nl'))
    }))
    .filter((groep) => groep.leden.length > 0);

  return { groepen };
}

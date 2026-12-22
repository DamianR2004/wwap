import { sanity, fotoSets } from '$lib/server/sanity';

// Foto van Remco: dezelfde (vierkante) foto als op de teampagina, uit Sanity
export async function load() {
  try {
    const remco = await sanity.fetch(
      `*[_type == "teamMember" && name == "Remco Verschuur"][0] { image }`
    );
    return { foto: remco?.image?.asset ? fotoSets(remco.image) : null };
  } catch (fout) {
    // Sanity onbereikbaar: pagina toont een vlak in plaats van de foto
    console.error('Foto van Remco ophalen uit Sanity mislukt:', fout);
    return { foto: null };
  }
}

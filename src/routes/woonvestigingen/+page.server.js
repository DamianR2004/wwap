import { redirect } from '@sveltejs/kit';

// Woonvestigingen heet nu Aanmelden
export function load() {
  redirect(301, '/aanmelden');
}

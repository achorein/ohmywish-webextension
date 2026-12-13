export function displayName(person: {
  name?: string | null;
  firstname?: string | null;
  lastname?: string | null;
} | null): string {
  if (!person) {
    return '';
  }
  if (person.name) {
    return person.name;
  }
  return [person.firstname, person.lastname].filter(Boolean).join(' ');
}

const BASE_URL = 'https://dogapi.dog/api/v2';

async function getJson(path) {
  const response = await fetch(`${BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

export async function fetchBreeds() {
  const json = await getJson('/breeds?page[size]=24');
  return json.data ?? [];
}

export async function fetchBreedById(id) {
  if (!id) return null;
  const json = await getJson(`/breeds/${id}`);
  return json.data;
}

export async function fetchFacts() {
  const json = await getJson('/facts?limit=5');
  return json.data ?? [];
}

export async function fetchGroups() {
  const json = await getJson('/groups');
  return json.data ?? [];
}

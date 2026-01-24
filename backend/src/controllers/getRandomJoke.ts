const baseUrl = "https://api.chucknorris.io/jokes";

export const getRandomJoke = async (category?: string) => {
  const url = category
    ? `${baseUrl}/random?category=${encodeURIComponent(category).trim()}`
    : `${baseUrl}/random`;

  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Erro na API do Chuck Norris: ${response.status}`);
  }

  const data = await response.json();

  return {
    id: data.id,
    value: data.value,
    categories: data.categories ?? [],
    created_at: data.created_at,
    updated_at: data.updated_at,
    icon_url: data.icon_url,
    url: data.url,
  };
};
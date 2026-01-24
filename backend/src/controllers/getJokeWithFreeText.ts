const baseUrl = "https://api.chucknorris.io/jokes";

export const getJokeWithFreeText = async (text: string) => {
  const url = `${baseUrl}/search?query=${encodeURIComponent(text).trim()}`;

  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Erro na API do Chuck Norris: ${response.status}`);
  }

  const data = await response.json();

  const getRandomJoke = Math.floor(Math.random() * data.total);

  const joke = data.result?.[getRandomJoke];

  if (!joke) {
    return {
      total: 0,
      joke: null,
    };
  }

  return {
    total: data.total,
    joke: {
      id: joke.id,
      value: joke.value,
      categories: joke.categories ?? [],
      created_at: joke.created_at,
      updated_at: joke.updated_at,
      icon_url: joke.icon_url,
      url: joke.url,
    },
  };
};

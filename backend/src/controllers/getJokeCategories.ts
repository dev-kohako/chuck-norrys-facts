const baseUrl = "https://api.chucknorris.io/jokes";

export const getJokeCategories = async (): Promise<string[]> => {
  const response = await fetch(`${baseUrl}/categories`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Erro na API do Chuck Norris: ${response.status}`);
  }

  return response.json();
};
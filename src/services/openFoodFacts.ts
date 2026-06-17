export async function searchFood(query: string) {
  try {
    const response = await fetch(
      `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=20`
    );

    const data = await response.json();

    return data.products || [];
  } catch (error) {
    console.error("Food search error:", error);
    return [];
  }
}
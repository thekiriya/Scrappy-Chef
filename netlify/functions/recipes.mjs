export default async (request) => {
  try {
    const url = new URL(request.url);
    const params = url.searchParams;
    params.set("apiKey", process.env.SPOONACULAR_API_KEY);

    const spoonacularUrl =
      `https://api.spoonacular.com/recipes/complexSearch?${params.toString()}`;

    const response = await fetch(spoonacularUrl);
    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Proxy error:", error);
    return new Response(
      JSON.stringify({ error: "Something went wrong on the proxy." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};
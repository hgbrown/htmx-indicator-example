Deno.serve({ port: 8000 }, async (req: Request): Promise<Response> => {
  const url = new URL(req.url);

  if (url.pathname === "/api/slow-endpoint") {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return new Response("<p>Data loaded successfully! 🎉</p>", {
      headers: { "Content-Type": "text/html" },
    });
  }

  return new Response("Not Found", { status: 404 });
});

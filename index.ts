const html = `<!DOCTYPE html>
<html>
<head>
    <script src="https://unpkg.com/htmx.org@2.0.4"></script>
    <style>
        .htmx-indicator {
            display: none;
        }
        .htmx-request .htmx-indicator,
        .htmx-request.htmx-indicator {
            display: inline-block;
        }
        .spinner {
            animation: spin 1s linear infinite;
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    </style>
</head>
<body>
    <button hx-get="/api/slow-endpoint" 
            hx-target="#result">
        Fetch Data
        <span class="htmx-indicator spinner">⟳</span>
    </button>
    
    <div id="result"></div>
</body>
</html>`;

Deno.serve({ port: 8000 }, async (req: Request): Promise<Response> => {
  const url = new URL(req.url);

  if (url.pathname === "/" || url.pathname === "/index.html") {
    return new Response(html, {
      headers: { "Content-Type": "text/html" },
    });
  }

  if (url.pathname === "/api/slow-endpoint") {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return new Response("<p>Data loaded successfully! 🎉</p>", {
      headers: { "Content-Type": "text/html" },
    });
  }

  return new Response("Not Found", { status: 404 });
});

import http from "http";

const server = http.createServer(async (req, res) => {
  const apiUrl =
    "http://rugbyleague-api.stats.com/api/NRL/matchStatsAndEvents/20251330110.json";

  const username = process.env.API_USERNAME;
  const password = process.env.API_PASSWORD;

  try {
    const response = await fetch(apiUrl, {
      headers: {
        Authorization: "Basic " + Buffer.from(`${username}:${password}`).toString("base64"),
      },
    });

    if (!response.ok) {
      res.writeHead(response.status, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: `Upstream error ${response.status}` }));
      return;
    }

    const data = await response.json();
    res.writeHead(200, {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    });
    res.end(JSON.stringify(data));
  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: err.message }));
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));

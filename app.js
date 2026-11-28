const http = require("http");

const port = Number.parseInt(process.env.PORT || "3000", 10);

function requestHandler(request, response) {
  if (request.method === "GET" && request.url === "/") {
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("KT3 App\n");
    return;
  }

  if (request.method === "GET" && request.url === "/health") {
    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify({ status: "ok" }));
    return;
  }

  response.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify({ error: "not found" }));
}

function createServer() {
  return http.createServer(requestHandler);
}

if (require.main === module) {
  createServer().listen(port, "0.0.0.0", () => {
    console.log(`KT3 application is listening on port ${port}`);
  });
}

module.exports = { createServer, requestHandler };

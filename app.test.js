const { createServer } = require("./app");

let server;
let baseUrl;

beforeAll((done) => {
  server = createServer();
  server.listen(0, "127.0.0.1", () => {
    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
    done();
  });
});

afterAll((done) => {
  server.close(done);
});

test("GET / returns KT3 App", async () => {
  const response = await fetch(`${baseUrl}/`);

  expect(response.status).toBe(200);
  await expect(response.text()).resolves.toBe("KT3 App\n");
});

test("GET /health returns healthy JSON", async () => {
  const response = await fetch(`${baseUrl}/health`);

  expect(response.status).toBe(200);
  await expect(response.json()).resolves.toEqual({ status: "ok" });
});

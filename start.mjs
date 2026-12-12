import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};
createServer(async (req, res) => {
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    const file =
      /^\/(assets|images|css)\/[\w.-]+$/.test(path) || path === "/products.json"
        ? path
        : "/index.html";
    const bytes = await readFile(new URL("./dist" + file, import.meta.url));
    res.writeHead(200, { "Content-Type": types[extname(file)] });
    res.end(bytes);
  } catch {
    res.writeHead(404);
    res.end();
  }
}).listen(4174, "127.0.0.1", () =>
  console.log("ТехноЛавка — http://127.0.0.1:4174"),
);

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDirectory = path.dirname(fileURLToPath(import.meta.url));
const publicDirectory = path.join(projectDirectory, "public");
const productsFile = path.join(projectDirectory, "data", "products.json");
const port = Number.parseInt(process.env.PORT ?? "4173", 10);

const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
]);

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(JSON.stringify(payload));
}

async function serveProducts(response) {
  try {
    const source = await readFile(productsFile, "utf8");
    const catalog = JSON.parse(source);
    const whatsappPhone = (process.env.WHATSAPP_PHONE ?? "").replace(/\D/g, "");

    sendJson(response, 200, {
      products: catalog.products,
      updatedAt: catalog.updatedAt,
      whatsappPhone,
    });
  } catch (error) {
    console.error("Gagal membaca data katalog:", error);
    sendJson(response, 500, {
      message: "Data katalog belum dapat dibaca.",
    });
  }
}

async function serveStaticFile(response, pathname) {
  let decodedPath;

  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    response.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Alamat halaman tidak valid.");
    return;
  }

  const isDataFile = decodedPath.startsWith("/data/");
  const rootDirectory = isDataFile
    ? path.join(projectDirectory, "data")
    : publicDirectory;
  const relativePath = isDataFile
    ? decodedPath.slice("/data/".length)
    : decodedPath === "/"
      ? "index.html"
      : decodedPath.slice(1);
  const absolutePath = path.resolve(rootDirectory, relativePath);
  const pathFromRoot = path.relative(rootDirectory, absolutePath);

  if (
    pathFromRoot.startsWith("..") ||
    path.isAbsolute(pathFromRoot) ||
    (isDataFile && !absolutePath.endsWith(".json"))
  ) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Halaman tidak ditemukan.");
    return;
  }

  try {
    const file = await readFile(absolutePath);
    const extension = path.extname(absolutePath);
    response.writeHead(200, {
      "Cache-Control": "no-cache",
      "Content-Type": contentTypes.get(extension) ?? "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(file);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Gagal menyajikan berkas:", error);
    }

    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Halaman tidak ditemukan.");
  }
}

const server = createServer(async (request, response) => {
  const requestUrl = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);

  if (request.method !== "GET") {
    response.writeHead(405, {
      Allow: "GET",
      "Content-Type": "text/plain; charset=utf-8",
    });
    response.end("Metode tidak didukung.");
    return;
  }

  if (requestUrl.pathname === "/api/products") {
    await serveProducts(response);
    return;
  }

  await serveStaticFile(response, requestUrl.pathname);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Loka Anyam tersedia di http://localhost:${port}`);
});

server.on("error", (error) => {
  console.error("Server tidak dapat dijalankan:", error);
  process.exitCode = 1;
});

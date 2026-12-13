// Автономная сборка статического демо. Использует только ресурсы этого каталога.
import { readFileSync, writeFileSync } from "node:fs";
const local = name => new URL(name, import.meta.url);
const text = name => readFileSync(local(name), "utf8");
const types = { svg: "image/svg+xml", webp: "image/webp", woff2: "font/woff2" };
const uri = name => {
  const type = types[name.split(".").pop()];
  if (!type || name.includes("..") || !/^(?:images\/|fonts\/|icons\/|icon\.svg)/.test(name)) {
    throw new Error("Проверь локальный ресурс " + name);
  }
  return "data:" + type + ";base64," + readFileSync(local(name)).toString("base64");
};

const styles = text("styles.css").replace(/url\("\.\/([^"]+)"\)/g, (_, file) => 'url("' + uri(file) + '")');
const licenses = ["fonts/OFL.txt", "icons/LICENSE.txt"].map(text).join("\n");
const html = text("index.html")
  .replace('<link rel="stylesheet" href="styles.css?v=orbit-1">', () => "<style>\n/*\n" + licenses + "\n*/\n" + styles + "</style>")
  .replace('href="icon.svg"', () => 'href="' + uri("icon.svg") + '"')
  .replace(/src="(images\/[^"]+)"/g, (_, file) => 'src="' + uri(file) + '"')
  .replace('<script src="app.js?v=orbit-1" defer></script>', "")
  .replace("</body>", () => "<script>\n" + text("app.js") + "\n</script>\n</body>");
writeFileSync(local("Нейроспутник.html"),html);

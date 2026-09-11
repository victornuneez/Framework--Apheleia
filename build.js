// Pequenho script que corrige los imports de los componentes de jsx a js.

import fs from "node:fs/promises";
import path from "node:path";

const distPath = "./dist";

const files = await fs.readdir(distPath, {
  recursive: true,
});

for (const file of files) {
  if (!file.endsWith(".js")) {
    continue;
  }

  const filePath = path.join(distPath, file);

  let content = await fs.readFile(filePath, "utf8");

  content = content.replaceAll(".jsx", ".js");

  await fs.writeFile(filePath, content, "utf8");
}

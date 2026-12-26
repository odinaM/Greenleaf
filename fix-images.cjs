const fs = require("fs");
const path = require("path");

const jsonPath = path.join(__dirname, "src/data/products.json");
const publicDir = path.join(__dirname, "public");

const products = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
let fixedCount = 0;

products.forEach((product) => {
  // Проверяем, существует ли файл по текущему пути
  const currentFullPath = path.join(publicDir, product.image);

  if (!fs.existsSync(currentFullPath)) {
    const dir = path.dirname(currentFullPath);
    const baseName = path.parse(product.image).name; // например, sealuxe4

    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir);
      // Ищем файл с таким же именем, но любым расширением
      const match = files.find((f) => path.parse(f).name === baseName);

      if (match) {
        product.image = `/products/${product.brand}/${match}`;
        fixedCount++;
      }
    }
  }
});

fs.writeFileSync(jsonPath, JSON.stringify(products, null, 2), "utf-8");
console.log(`Готово! Исправлено путей к картинкам: ${fixedCount}`);

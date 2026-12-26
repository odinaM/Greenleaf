const fs = require("fs");
const path = require("path");

const productsDir = path.join(__dirname, "public/products");
// Сохраняем прямо в папку src/data/
const outputFile = path.join(__dirname, "src/data/products.json");

const products = [];
let currentId = 1;

const brands = fs.readdirSync(productsDir);

brands.forEach((brand) => {
  const brandPath = path.join(productsDir, brand);

  if (fs.statSync(brandPath).isDirectory()) {
    const files = fs
      .readdirSync(brandPath)
      .filter((file) => /\.(jpg|jpeg|png|webp|avif)$/i.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    files.forEach((file) => {
      const fileName = path.parse(file).name;

      products.push({
        id: currentId++,
        brand: brand,
        name: `Товар ${fileName}`,
        desc: "",
        partnerPrice: 0,
        retailPrice: 0,
        image: `/products/${brand}/${file}`,
      });
    });
  }
});

fs.writeFileSync(outputFile, JSON.stringify(products, null, 2), "utf-8");
console.log(`Готово! Собрано товаров: ${products.length}`);

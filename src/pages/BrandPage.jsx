import { useParams, Link } from "react-router-dom";
import { PRODUCTS, BRANDS } from "../data/products";

export default function BrandPage() {
  const { brandName } = useParams();
  const brand = decodeURIComponent(brandName);
  const brandInfo = BRANDS.find((b) => b.name === brand);
  const products = PRODUCTS.filter((p) => p.brand === brand);

  return (
    <section>
      <div className="section-head">
        <Link to="/#brands" className="back-link">
          ← Все бренды
        </Link>
        <h2>{brandInfo?.name || brand}</h2>
        <p>{brandInfo?.desc || `Товары бренда ${brand}`}</p>
      </div>

      {products.length === 0 ? (
        <p className="empty">Товаров этого бренда пока нет.</p>
      ) : (
        <div className="products">
          {products.map((p) => (
            <div key={p.id} className="product-card">
              {/* Картинка товара */}
              <img src={p.image} alt={p.name} className="product-img" />

              <div className="product-body">
                {/* Бренд */}
                <div className="product-brand">{p.brand}</div>

                {/* Название */}
                <h3>{p.name}</h3>

                {/* Описание */}
                <div className="desc">{p.desc}</div>

                {/* Цены */}
                <div className="product-foot">
                  <div className="prices">
                    <div className="price-row">
                      <span className="price-label">Партнёрская:</span>
                      <span className="price partner">
                        {p.partnerPrice.toLocaleString("ru-RU")} ₽
                      </span>
                    </div>
                    <div className="price-row">
                      <span className="price-label">Розничная:</span>
                      <span className="price retail">
                        {p.retailPrice.toLocaleString("ru-RU")} ₽
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

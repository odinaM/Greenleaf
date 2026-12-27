import { Link } from "react-router-dom";
import { BRANDS } from "../data/products";
import BG from "../assets/fon.png";

export default function Home() {
  return (
    <>
      <div className="hero">
        <div>
          <h1>
            Косметика и <em>товары для дома</em> GreenLeaf
          </h1>
          <p>
            Экологичная продукция, проверенные бренды и уход, которому можно
            доверять.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              document
                .getElementById("brands")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Смотреть бренды
          </button>
          <div className="hero-badges">
            <div className="badge"> Экологичная продукция</div>
            <div className="badge"> Международные бренды</div>
            <div className="badge"> Более 5000 клиентов</div>
          </div>
        </div>
        <div className="hero-visual">
          <img src={BG} alt="FON" />
        </div>
      </div>

      <section id="about">
        <div className="section-head">
          <h2>О компании</h2>
          <p>
            GreenLeaf — экосистема качества и экологичной продукции для всей
            семьи.
          </p>
        </div>
        <div className="about-grid">
          <div className="about-card">
            <h3>Экологическая продукция</h3>
            <p>
              Сотрудничаем с ведущими научно-исследовательскими предприятиями в
              области ухода за кожей.
            </p>
          </div>
          <div className="about-card">
            <h3>Международные бренды</h3>
            <p>
              Представляем несколько направлений продуктов по демократичным
              ценам.
            </p>
          </div>
          <div className="about-card">
            <h3>Быстрый старт бизнеса</h3>
            <p>
              Удобные инструменты для доходов, велком-пакет с планом развития.
            </p>
          </div>
          <div className="about-card">
            <h3>Команда лидеров</h3>
            <p>Обучающие материалы, тренинги и семинары.</p>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section id="brands">
        <div className="section-head">
          <h2>Наши бренды</h2>
          <p>Нажмите на бренд, чтобы посмотреть все товары.</p>
        </div>
        <div className="brands-grid">
          {BRANDS.map((b) => (
            <Link
              key={b.name}
              to={`/brand/${encodeURIComponent(b.name)}`}
              className="brand-card brand-link"
            >
              <div className="brand-icon">{b.icon}</div>
              <h4>{b.name}</h4>
              <p>{b.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

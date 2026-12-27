import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartModal from "./CartModal";

export default function Layout() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { totalCount } = useCart();

  return (
    <>
      <header>
        <nav className="nav">
          <Link to="/" className="logo">
            GreenLeaf
          </Link>
          <div className="nav-links">
            <Link
              to="/"
              onClick={() => {
                setTimeout(() => {
                  document
                    .getElementById("about")
                    ?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
            >
              О компании
            </Link>
            <Link
              to="/"
              onClick={() => {
                setTimeout(() => {
                  document
                    .getElementById("brands")
                    ?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
            >
              Бренды
            </Link>
            <button
              type="button"
              className="header-cart-btn"
              onClick={() => setIsCartOpen(true)}
            >
              Корзина ({totalCount})
            </button>
          </div>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <div className="logo">GreenLeaf</div>
        <div>
          © 2026 GreenLeaf. Косметика и товары для дома с заботой о вас.
        </div>
        <div className="footer-contacts">
          Для заказа пишите: <a href="tel:+79507226462">+7 (950) 722-64-62</a> ·{" "}
          <a
            href="whatsapp://send?phone=79507226462"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </footer>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

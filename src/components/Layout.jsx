import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <header>
        <nav className="nav">
          <Link to="/" className="logo">
            GreenLeaf
          </Link>
          <div className="nav-links">
            <a href="/#about">О компании</a>
            <a href="/#brands">Бренды</a>
          </div>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <div className="logo">GreenLeaf</div>
        <div>
          © 2024 GreenLeaf. Косметика и товары для дома с заботой о вас.
        </div>
      </footer>
    </>
  );
}

import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function CartModal({ isOpen, onClose }) {
  const { cart, updateQty, clearCart, totalRetail, totalPartner } = useCart();
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const SELLER_PHONE = "+7 (900) 000-00-00";
  const WHATSAPP_NUMBER = "79966922500";
  const TELEGRAM_USERNAME = "mel1eq";

  // текст заказа
  const buildOrderText = () => {
    const lines = cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} — ${item.qty} шт. (${item.retailPrice * item.qty} ₽)`,
    );
    return (
      `Здравствуйте! Хочу оформить заказ Greenleaf:\n\n` +
      lines.join("\n") +
      `\n\nИтого (розница): ${totalRetail} ₽` +
      `\nИтого (партнёрская): ${totalPartner} ₽`
    );
  };

  const orderText = buildOrderText();
  const encodedText = encodeURIComponent(orderText);

  const telegramAppUrl = `tg://resolve?domain=${TELEGRAM_USERNAME}&text=${encodedText}`;
  const whatsappAppUrl = `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${encodedText}`;

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      alert("Не удалось скопировать автоматически. Выделите текст вручную.");
    }
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Ваша корзина</h2>
          <button type="button" onClick={onClose}>
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <p>Корзина пока пуста. Добавьте товары из каталога!</p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p>{item.retailPrice} ₽ / шт.</p>
                  </div>
                  <div className="qty-controls">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1)}
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => updateQty(item.id, 1)}>
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <p>
                Сумма (розница): <strong>{totalRetail} ₽</strong>
              </p>
              <p>
                Сумма (для партнёров): <strong>{totalPartner} ₽</strong>
              </p>
            </div>

            {/* Блок связи с продавцом */}
            <div className="seller-contacts">
              <p className="seller-note">
                Для заказа позвоните по номеру{" "}
                <a href={`tel:${SELLER_PHONE.replace(/[^+\d]/g, "")}`}>
                  {SELLER_PHONE}
                </a>{" "}
                или отправьте список товаров в мессенджер:
              </p>

              <div className="messenger-buttons">
                <button
                  type="button"
                  onClick={handleCopyOrder}
                  className="add-to-cart-btn"
                >
                  {copied
                    ? "✓ Список товаров скопирован!"
                    : "Скопировать текст заказа"}
                </button>

                <a href={telegramAppUrl} className="btn-tg">
                  Открыть чат в Telegram (@{TELEGRAM_USERNAME})
                </a>

                <a href={whatsappAppUrl} className="btn-wa">
                  Открыть чат в WhatsApp
                </a>
              </div>
            </div>

            <button type="button" className="btn-clear" onClick={clearCart}>
              Очистить корзину
            </button>
          </>
        )}
      </div>
    </div>
  );
}

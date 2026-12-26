import { useCart } from "../context/CartContext";

export default function CartModal({ isOpen, onClose }) {
  const { cart, updateQty, clearCart, totalRetail, totalPartner } = useCart();

  if (!isOpen) return null;

  // Контакты продавца (замени на реальные)
  const SELLER_PHONE = "+7 (900) 000-00-00";
  const WHATSAPP_NUMBER = "79000000000"; // только цифры, начиная с 7
  const TELEGRAM_USERNAME = "username_prodavca"; // без символа @

  // Формируем текст заказа для мессенджеров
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

  const encodedText = encodeURIComponent(buildOrderText());
  const whatsappUrl = `https://wa.me{WHATSAPP_NUMBER}?text=${encodedText}`;
  const telegramUrl = `https://t.me{TELEGRAM_USERNAME}?text=${encodedText}`;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Ваша корзина</h2>
          <button onClick={onClose}>✕</button>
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
                    <button onClick={() => updateQty(item.id, -1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)}>+</button>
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
                Для оформления заказа свяжитесь с продавцом по телефону{" "}
                <a href={`tel:${SELLER_PHONE.replace(/[^+\d]/g, "")}`}>
                  {SELLER_PHONE}
                </a>{" "}
                или отправьте собранную корзину в мессенджер:
              </p>

              <div className="messenger-buttons">
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-tg"
                >
                  Отправить заказ в Telegram
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-wa"
                >
                  Отправить заказ в WhatsApp
                </a>
              </div>
            </div>

            <button className="btn-clear" onClick={clearCart}>
              Очистить корзину
            </button>
          </>
        )}
      </div>
    </div>
  );
}

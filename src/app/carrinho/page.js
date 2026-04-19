"use client";

import Link from "next/link";
import { useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import {
  formatPrice,
  getCart,
  getCartTotal,
  removeFromCart,
  updateCartQuantity,
} from "@/lib/store";

export default function CarrinhoPage() {
  const [cart, setCart] = useState(() => getCart());

  function refresh() {
    setCart(getCart());
  }

  function changeQuantity(bookId, quantity) {
    updateCartQuantity(bookId, quantity);
    refresh();
  }

  function removeItem(bookId) {
    removeFromCart(bookId);
    refresh();
  }

  const total = getCartTotal(cart);

  return (
    <>
      <div className="grain-overlay" />
      <Header />
      <main className="cart-container">
        <h1 className="cart-title">Meu carrinho</h1>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <h2>Seu carrinho esta vazio</h2>
            <Link href="/catalogo" className="btn btn-primary">
              Ir para o catalogo
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <div className="item-icon">{item.icon}</div>
                  <div className="item-info">
                    <h3>{item.title}</h3>
                    <p>{item.author}</p>
                  </div>
                  <div className="item-quantity">
                    <button
                      className="qty-btn"
                      onClick={() => changeQuantity(item.id, item.quantity - 1)}
                      type="button"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => changeQuantity(item.id, item.quantity + 1)}
                      type="button"
                    >
                      +
                    </button>
                  </div>
                  <div className="item-price">{formatPrice(item.price * item.quantity)}</div>
                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                    type="button"
                  >
                    Remover
                  </button>
                </article>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="summary-row">
                <span>Frete:</span>
                <span>{formatPrice(0)}</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total:</span>
                <span>{formatPrice(total)}</span>
              </div>
              <Link href="/checkout" className="btn btn-success">
                Finalizar compra
              </Link>
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

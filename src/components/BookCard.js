"use client";

import { useEffect, useState } from "react";
import { addToCart, formatPrice } from "@/lib/store";

export default function BookCard({ book }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function handleAdd(event) {
    event.stopPropagation();
    addToCart(book);
  }

  return (
    <>
      <article
        className="book-card"
        onClick={() => setIsOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsOpen(true);
          }
        }}
      >
        <div className="book-cover" aria-hidden="true">
          <span>{book.icon}</span>
        </div>
        <div className="book-info">
          <div className="book-category">{book.category}</div>
          <h3 className="book-title">{book.title}</h3>
          <p className="book-author">{book.author}</p>
          <p className="book-description">{book.description}</p>
          <div className="book-footer">
            <span className="book-price">{formatPrice(book.price)}</span>
            <button className="add-cart-btn" onClick={handleAdd} type="button">
              Adicionar
            </button>
          </div>
        </div>
      </article>

      {isOpen ? (
        <div
          aria-modal="true"
          className="book-modal-backdrop"
          onClick={() => setIsOpen(false)}
          role="dialog"
        >
          <article className="book-modal" onClick={(event) => event.stopPropagation()}>
            <button
              aria-label="Fechar detalhes do livro"
              className="book-modal-close"
              onClick={() => setIsOpen(false)}
              type="button"
            >
              x
            </button>
            <div className="book-modal-cover" aria-hidden="true">
              <span>{book.icon}</span>
            </div>
            <div className="book-modal-info">
              <span className="book-category">{book.category}</span>
              <h2>{book.title}</h2>
              <p className="book-modal-author">{book.author}</p>
              <p className="book-modal-description">{book.description}</p>
              <dl className="book-modal-meta">
                <div>
                  <dt>Editora</dt>
                  <dd>{book.publisher}</dd>
                </div>
                <div>
                  <dt>Paginas</dt>
                  <dd>{book.pages}</dd>
                </div>
                <div>
                  <dt>ISBN</dt>
                  <dd>{book.isbn}</dd>
                </div>
              </dl>
              <div className="book-modal-actions">
                <strong>{formatPrice(book.price)}</strong>
                <button className="add-cart-btn modal-cart-btn" onClick={handleAdd} type="button">
                  Adicionar ao carrinho
                </button>
              </div>
            </div>
          </article>
        </div>
      ) : null}
    </>
  );
}

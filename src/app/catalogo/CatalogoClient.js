"use client";

import { useMemo, useState } from "react";
import BookCard from "@/components/BookCard";

export default function CatalogoClient({ books, categories, sourceMessage }) {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);

  const filteredBooks = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return books.filter((book) => {
      const matchesSearch =
        !searchTerm ||
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm);
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(book.category);

      return matchesSearch && matchesCategory;
    });
  }, [books, search, selectedCategories]);

  function toggleCategory(category) {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    );
  }

  return (
    <main className="catalog-container">
      <aside className="filters">
        <div className="filter-section">
          <h3>Buscar</h3>
          <input
            className="search-box"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Digite o titulo ou autor..."
            type="search"
            value={search}
          />
        </div>
        <div className="filter-section">
          <h3>Categorias</h3>
          <div className="filter-group">
            {categories.map((category) => (
              <label key={category.value}>
                <input
                  checked={selectedCategories.includes(category.value)}
                  onChange={() => toggleCategory(category.value)}
                  type="checkbox"
                />
                {category.label}
              </label>
            ))}
          </div>
        </div>
      </aside>

      <section>
        <div className="page-heading">
          <div>
            <h1>Catalogo</h1>
            <p>{filteredBooks.length} livros encontrados</p>
          </div>
          <span className="catalog-source">{sourceMessage}</span>
        </div>
        <div className="books-grid">
          {filteredBooks.map((book) => (
            <BookCard book={book} key={book.id} />
          ))}
        </div>
      </section>
    </main>
  );
}

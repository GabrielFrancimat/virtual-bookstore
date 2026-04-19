import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { books as fallbackBooks, categories as fallbackCategories } from "@/data/books";
import { supabase } from "@/lib/supabaseClient";
import CatalogoClient from "./CatalogoClient";

export const dynamic = "force-dynamic";

function getBookEmoji(categorySlug) {
  const emojis = {
    biografia: "👤",
    fantasia: "📚",
    ficcao: "📖",
    negocios: "💡",
    "nao-ficcao": "🌍",
    romance: "💌",
    suspense: "🔍",
  };

  return emojis[categorySlug] || "📚";
}

async function getCatalogData() {
  const { data, error } = await supabase
    .from("books")
    .select(
      `
        id,
        title,
        author,
        description,
        isbn,
        price,
        cover_url,
        publisher,
        pages,
        categories (
          name,
          slug
        )
      `,
    )
    .eq("active", true)
    .order("title", { ascending: true });

  if (error) {
    return {
      books: fallbackBooks,
      categories: fallbackCategories,
      sourceMessage: `Nao foi possivel carregar o Supabase: ${error.message}`,
    };
  }

  const books = data.map((book) => {
    const categorySlug = book.categories?.slug || "sem-categoria";

    return {
      id: book.id,
      title: book.title,
      author: book.author,
      category: categorySlug,
      categoryLabel: book.categories?.name || "Sem categoria",
      price: Number(book.price),
      icon: getBookEmoji(categorySlug),
      description: book.description || "Sem descricao cadastrada.",
      isbn: book.isbn || "Nao informado",
      pages: book.pages || "Nao informado",
      publisher: book.publisher || "Nao informado",
      coverUrl: book.cover_url,
    };
  });

  const categoryMap = new Map();
  books.forEach((book) => {
    if (!categoryMap.has(book.category)) {
      categoryMap.set(book.category, {
        value: book.category,
        label: book.categoryLabel || book.category,
      });
    }
  });

  return {
    books,
    categories: Array.from(categoryMap.values()),
    sourceMessage: "Catalogo carregado do Supabase.",
  };
}

export default async function CatalogoPage() {
  const { books, categories, sourceMessage } = await getCatalogData();

  return (
    <>
      <div className="grain-overlay" />
      <Header />
      <CatalogoClient books={books} categories={categories} sourceMessage={sourceMessage} />
      <Footer />
    </>
  );
}

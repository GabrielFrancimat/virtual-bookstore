"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getCart, getCartCount, getCurrentUser, logoutUser } from "@/lib/store";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);

  useEffect(() => {
    function syncState() {
      setCartCount(getCartCount(getCart()));
      setUser(getCurrentUser());
    }

    syncState();
    window.addEventListener("storage", syncState);
    window.addEventListener("bookstore-storage", syncState);

    return () => {
      window.removeEventListener("storage", syncState);
      window.removeEventListener("bookstore-storage", syncState);
    };
  }, []);

  function handleLogout() {
    logoutUser();
    router.push("/");
  }

  const links = [
    { href: "/", label: "Home" },
    { href: "/catalogo", label: "Catalogo" },
    { href: "/perfil", label: "Perfil" },
  ];

  return (
    <header>
      <nav>
        <Link href="/" className="logo">
          BookStore
        </Link>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.href}>
              <Link className={pathname === link.href ? "active-link" : ""} href={link.href}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/carrinho" aria-label="Carrinho" className="cart-link">
              <span className="cart-icon">Carrinho</span>
              {cartCount > 0 ? <span className="cart-badge">{cartCount}</span> : null}
            </Link>
          </li>
          <li>
            {user ? (
              <button className="nav-button" onClick={handleLogout} type="button">
                Sair
              </button>
            ) : (
              <Link href="/login">Login</Link>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}

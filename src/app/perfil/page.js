"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { formatPrice, getCurrentUser, getUsers, logoutUser } from "@/lib/store";

export default function PerfilPage() {
  const router = useRouter();
  const [user] = useState(() => getCurrentUser());
  const [orders] = useState(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) return [];
    return getUsers().find((item) => item.id === currentUser.id)?.orders || [];
  });

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [router, user]);

  function handleLogout() {
    logoutUser();
    router.push("/");
  }

  if (!user) return null;

  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);

  return (
    <>
      <div className="grain-overlay" />
      <Header />
      <main className="profile-container">
        <section className="profile-header">
          <div className="profile-info">
            <div className="avatar" aria-hidden="true">
              {user.name.slice(0, 1).toUpperCase()}
            </div>
            <div className="user-details">
              <h1>{user.name}</h1>
              <p>{user.email}</p>
              <div className="user-stats">
                <div className="stat">
                  <span className="stat-number">{orders.length}</span>
                  <span className="stat-label">PEDIDOS</span>
                </div>
                <div className="stat">
                  <span className="stat-number">{formatPrice(totalSpent)}</span>
                  <span className="stat-label">TOTAL GASTO</span>
                </div>
                <div className="stat">
                  <span className="stat-number">Premium</span>
                  <span className="stat-label">STATUS</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="dashboard">
          <article className="dashboard-card">
            <div className="card-header">
              <span className="card-icon">Pedidos</span>
              <h2 className="card-title">Meus pedidos</h2>
            </div>
            {orders.length === 0 ? (
              <p className="muted-text">Nenhum pedido realizado ainda.</p>
            ) : (
              orders.slice(0, 5).map((order) => (
                <div className="order-item" key={order.id}>
                  <div className="order-header">
                    <span className="order-number">#{order.id}</span>
                    <span className="order-status status-processing">Em processamento</span>
                  </div>
                  <p>{order.items.length} item(ns)</p>
                  <strong>{formatPrice(order.total)}</strong>
                </div>
              ))
            )}
          </article>

          <article className="dashboard-card">
            <div className="card-header">
              <span className="card-icon">Acoes</span>
              <h2 className="card-title">Acoes rapidas</h2>
            </div>
            <Link href="/catalogo" className="btn btn-primary full-width">
              Continuar comprando
            </Link>
            <Link href="/carrinho" className="btn btn-secondary full-width">
              Ver carrinho
            </Link>
            <button className="btn btn-secondary full-width" onClick={handleLogout} type="button">
              Sair da conta
            </button>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}

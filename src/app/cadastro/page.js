"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Header from "@/components/Header";
import { registerUser } from "@/lib/store";

export default function CadastroPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setMessage("As senhas nao coincidem.");
      return;
    }

    const result = registerUser({
      name: formData.get("name"),
      email: formData.get("email"),
      password,
    });

    if (!result.success) {
      setMessage(result.message);
      return;
    }

    router.push("/login");
  }

  return (
    <>
      <div className="grain-overlay" />
      <Header />
      <main className="auth-container">
        <h1 className="auth-title">Cadastro</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nome completo</label>
            <input className="form-input" id="name" name="name" required type="text" />
          </div>
          <div className="form-group">
            <label htmlFor="email">E-mail</label>
            <input className="form-input" id="email" name="email" required type="email" />
          </div>
          <div className="form-group">
            <label htmlFor="password">Senha</label>
            <input
              className="form-input"
              id="password"
              minLength={6}
              name="password"
              required
              type="password"
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar senha</label>
            <input
              className="form-input"
              id="confirmPassword"
              name="confirmPassword"
              required
              type="password"
            />
          </div>
          {message ? <p className="error-message">{message}</p> : null}
          <button className="btn btn-primary full-width" type="submit">
            Criar conta
          </button>
        </form>
        <p className="auth-link">
          Ja tem conta? <Link href="/login">Faca login</Link>
        </p>
      </main>
    </>
  );
}

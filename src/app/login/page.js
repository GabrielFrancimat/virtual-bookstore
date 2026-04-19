"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Header from "@/components/Header";
import { loginUser } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = loginUser(formData.get("email"), formData.get("password"));

    if (!result.success) {
      setMessage(result.message);
      return;
    }

    router.push("/perfil");
  }

  return (
    <>
      <div className="grain-overlay" />
      <Header />
      <main className="auth-container">
        <h1 className="auth-title">Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">E-mail</label>
            <input className="form-input" id="email" name="email" required type="email" />
          </div>
          <div className="form-group">
            <label htmlFor="password">Senha</label>
            <input className="form-input" id="password" name="password" required type="password" />
          </div>
          {message ? <p className="error-message">{message}</p> : null}
          <button className="btn btn-primary full-width" type="submit">
            Entrar
          </button>
        </form>
        <p className="auth-link">
          Nao tem conta? <Link href="/cadastro">Cadastre-se</Link>
        </p>
      </main>
    </>
  );
}

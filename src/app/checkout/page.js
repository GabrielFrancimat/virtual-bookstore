"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import {
  addOrder,
  clearCart,
  formatPrice,
  getCart,
  getCartTotal,
  getCurrentUser,
} from "@/lib/store";

export default function CheckoutPage() {
  const router = useRouter();
  const [cart] = useState(() => getCart());
  const [user] = useState(() => getCurrentUser());
  const [address, setAddress] = useState({
    cep: "",
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
  });
  const [cepStatus, setCepStatus] = useState("");
  const [isSearchingCep, setIsSearchingCep] = useState(false);
  const total = getCartTotal(cart);

  useEffect(() => {
    if (!user) {
      router.replace("/login");
      return;
    }

    if (cart.length === 0) {
      router.replace("/catalogo");
    }
  }, [cart.length, router, user]);

  function formatCep(value) {
    return value
      .replace(/\D/g, "")
      .slice(0, 8)
      .replace(/(\d{5})(\d)/, "$1-$2");
  }

  function updateAddressField(field, value) {
    setAddress((current) => ({
      ...current,
      [field]: field === "cep" ? formatCep(value) : value,
    }));
  }

  async function searchCep(rawCep) {
    const cep = rawCep.replace(/\D/g, "");

    if (cep.length !== 8) {
      setCepStatus("");
      return;
    }

    setIsSearchingCep(true);
    setCepStatus("Buscando endereco pelo CEP...");

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

      if (!response.ok) {
        throw new Error("Nao foi possivel consultar este CEP.");
      }

      const data = await response.json();

      if (data.erro) {
        setCepStatus("CEP nao encontrado. Preencha o endereco manualmente.");
        return;
      }

      setAddress((current) => ({
        ...current,
        cep: data.cep || current.cep,
        street: data.logradouro || current.street,
        complement: data.complemento || current.complement,
        neighborhood: data.bairro || current.neighborhood,
        city: data.localidade || current.city,
        state: data.uf || current.state,
      }));
      setCepStatus("Endereco preenchido automaticamente.");
    } catch (error) {
      setCepStatus(error.message || "Erro ao consultar o CEP.");
    } finally {
      setIsSearchingCep(false);
    }
  }

  function handleCepChange(event) {
    const formattedCep = formatCep(event.target.value);
    updateAddressField("cep", formattedCep);

    if (formattedCep.replace(/\D/g, "").length === 8) {
      searchCep(formattedCep);
    } else {
      setCepStatus("");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    addOrder({
      items: cart,
      total,
      status: "processing",
      address: {
        cep: formData.get("cep"),
        street: formData.get("street"),
        number: formData.get("number"),
        complement: formData.get("complement"),
        neighborhood: formData.get("neighborhood"),
        city: formData.get("city"),
        state: formData.get("state"),
      },
      payment: {
        cardName: formData.get("cardName"),
        cardNumberLast4: String(formData.get("cardNumber")).replace(/\D/g, "").slice(-4),
      },
    });

    clearCart();
    router.push("/perfil");
  }

  if (!user || cart.length === 0) return null;

  return (
    <>
      <div className="grain-overlay" />
      <Header />
      <main className="checkout-container">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <section className="checkout-section">
            <h1 className="section-title">Endereco de entrega</h1>
            <div className="form-group">
              <label htmlFor="cep">CEP</label>
              <input
                className="form-input"
                id="cep"
                inputMode="numeric"
                maxLength={9}
                name="cep"
                onBlur={(event) => searchCep(event.target.value)}
                onChange={handleCepChange}
                placeholder="00000-000"
                required
                value={address.cep}
              />
              {cepStatus ? (
                <p className={cepStatus.includes("automaticamente") ? "success-message" : "helper-message"}>
                  {cepStatus}
                </p>
              ) : null}
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="street">Rua</label>
                <input
                  className="form-input"
                  id="street"
                  name="street"
                  onChange={(event) => updateAddressField("street", event.target.value)}
                  required
                  value={address.street}
                />
              </div>
              <div className="form-group">
                <label htmlFor="number">Numero</label>
                <input
                  autoComplete="address-line2"
                  className="form-input"
                  id="number"
                  name="number"
                  onChange={(event) => updateAddressField("number", event.target.value)}
                  required
                  value={address.number}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="complement">Complemento</label>
              <input
                className="form-input"
                id="complement"
                name="complement"
                onChange={(event) => updateAddressField("complement", event.target.value)}
                value={address.complement}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="neighborhood">Bairro</label>
                <input
                  className="form-input"
                  id="neighborhood"
                  name="neighborhood"
                  onChange={(event) => updateAddressField("neighborhood", event.target.value)}
                  required
                  value={address.neighborhood}
                />
              </div>
              <div className="form-group">
                <label htmlFor="city">Cidade</label>
                <input
                  className="form-input"
                  id="city"
                  name="city"
                  onChange={(event) => updateAddressField("city", event.target.value)}
                  required
                  value={address.city}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="state">Estado</label>
                <input
                  className="form-input"
                  id="state"
                  maxLength={2}
                  name="state"
                  onChange={(event) => updateAddressField("state", event.target.value.toUpperCase())}
                  required
                  value={address.state}
                />
              </div>
              <div className="form-group checkout-cep-placeholder">
                <label>Status</label>
                <input
                  className="form-input"
                  disabled
                  value={isSearchingCep ? "Consultando ViaCEP..." : "Aguardando CEP"}
                />
              </div>
            </div>
          </section>

          <section className="checkout-section">
            <h2 className="section-title">Pagamento</h2>
            <div className="form-group">
              <label htmlFor="cardName">Nome no cartao</label>
              <input className="form-input" id="cardName" name="cardName" required />
            </div>
            <div className="form-group">
              <label htmlFor="cardNumber">Numero do cartao</label>
              <input className="form-input" id="cardNumber" maxLength={19} name="cardNumber" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cardExpiry">Validade</label>
                <input
                  className="form-input"
                  id="cardExpiry"
                  maxLength={5}
                  name="cardExpiry"
                  placeholder="MM/AA"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="cardCVV">CVV</label>
                <input className="form-input" id="cardCVV" maxLength={3} name="cardCVV" required />
              </div>
            </div>
            <button className="btn btn-success full-width" type="submit">
              Finalizar compra
            </button>
          </section>
        </form>

        <aside className="order-summary checkout-section">
          <h2 className="section-title">Resumo do pedido</h2>
          {cart.map((item) => (
            <div className="summary-item" key={item.id}>
              <div>
                <strong>{item.title}</strong>
                <small>
                  {item.author} ({item.quantity}x)
                </small>
              </div>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="summary-total">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="summary-row">
              <span>Frete:</span>
              <span>{formatPrice(0)}</span>
            </div>
            <div className="summary-row total-line">
              <span>Total:</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </aside>
      </main>
      <Footer />
    </>
  );
}

"use client";

export function readStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;

  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event("bookstore-storage"));
}

export function formatPrice(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function getCart() {
  return readStorage("cart", []);
}

export function saveCart(cart) {
  writeStorage("cart", cart);
}

export function addToCart(book) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === book.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...book, quantity: 1 });
  }

  saveCart(cart);
}

export function updateCartQuantity(bookId, quantity) {
  const nextCart = getCart()
    .map((item) =>
      item.id === bookId ? { ...item, quantity: Math.max(1, quantity) } : item,
    )
    .filter((item) => item.quantity > 0);

  saveCart(nextCart);
}

export function removeFromCart(bookId) {
  saveCart(getCart().filter((item) => item.id !== bookId));
}

export function clearCart() {
  saveCart([]);
}

export function getCartTotal(cart) {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

export function getCartCount(cart) {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

export function getUsers() {
  return readStorage("users", []);
}

export function getCurrentUser() {
  return readStorage("currentUser", null);
}

export function registerUser(userData) {
  const users = getUsers();

  if (users.some((user) => user.email === userData.email)) {
    return { success: false, message: "Este e-mail ja esta cadastrado." };
  }

  const user = {
    id: Date.now(),
    name: userData.name,
    email: userData.email,
    password: userData.password,
    createdAt: new Date().toISOString(),
    orders: [],
  };

  writeStorage("users", [...users, user]);
  return { success: true, message: "Conta criada com sucesso." };
}

export function loginUser(email, password) {
  const user = getUsers().find(
    (item) => item.email === email && item.password === password,
  );

  if (!user) {
    return { success: false, message: "E-mail ou senha incorretos." };
  }

  const { password: _password, ...safeUser } = user;
  writeStorage("currentUser", safeUser);
  return { success: true, message: "Login realizado com sucesso." };
}

export function logoutUser() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem("currentUser");
  window.dispatchEvent(new Event("bookstore-storage"));
}

export function addOrder(orderData) {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const users = getUsers();
  const order = {
    id: Date.now(),
    ...orderData,
    date: new Date().toISOString(),
  };

  const nextUsers = users.map((user) => {
    if (user.id !== currentUser.id) return user;
    return {
      ...user,
      orders: [order, ...(user.orders || [])],
    };
  });

  writeStorage("users", nextUsers);
  return order;
}

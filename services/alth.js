// src/services/auth.js

const MOCK_USER = {
  email: "marcio.coutinho@al.senac.br",
  senha: "123456",
};

const STORAGE_KEY = "session_user";

export function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function autenticar(email, senha) {
  return email === MOCK_USER.email && senha === MOCK_USER.senha;
}

export function salvarSessao(email, lembrar) {
  const sessao = { email, ts: Date.now() };
  const payload = JSON.stringify(sessao);

  if (lembrar) {
    localStorage.setItem(STORAGE_KEY, payload);
  } else {
    sessionStorage.setItem(STORAGE_KEY, payload);
  }
}

export function obterSessao() {
  return (
    sessionStorage.getItem(STORAGE_KEY) ||
    localStorage.getItem(STORAGE_KEY)
  );
}

export function limparSessao() {
  sessionStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(STORAGE_KEY);
}

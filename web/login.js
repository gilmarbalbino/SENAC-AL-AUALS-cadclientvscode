// src/pages/Login.jsx
import { useState } from "react";
import {
  autenticar,
  emailValido,
  salvarSessao,
} from "../services/auth";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [msg, setMsg] = useState("");
  const [processando, setProcessando] = useState(false);

  function preencherExemplo(e) {
    e.preventDefault();
    setEmail("marcio.coutinho@al.senac.br");
    setSenha("123456");
    setMsg("Credenciais de exemplo preenchidas.");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");

    if (!email || !senha) {
      return setMsg("Informe e-mail e senha.");
    }
    if (!emailValido(email)) {
      return setMsg("Informe um e-mail válido.");
    }

    setProcessando(true);

    await new Promise((r) => setTimeout(r, 400));

    if (!autenticar(email, senha)) {
      setProcessando(false);
      return setMsg(
        "Credenciais inválidas. Dica: marcio.coutinho@al.senac.br / 123456"
      );
    }

    salvarSessao(email, lembrar);
    setMsg("Login realizado!");
    onLogin({ email, ts: Date.now() });
  }

  return (
    <main className="container">
      <section className="card">
        <header className="header">
          <h1>Entrar</h1>
          <p>Acesse o sistema de cadastro de clientes</p>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="username"
            placeholder="voce@empresa.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="senha">Senha</label>
          <div className="password-field">
            <input
              id="senha"
              name="senha"
              type={mostrarSenha ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Sua senha"
              minLength={6}
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
            <button
              type="button"
              id="toggleSenha"
              aria-label="Mostrar/ocultar senha"
              onClick={() => setMostrarSenha((v) => !v)}
            >
              {mostrarSenha ? "🙈" : "👁️"}
            </button>
          </div>

          <div className="row">
            <label className="remember">
              <input
                id="lembrar"
                type="checkbox"
                checked={lembrar}
                onChange={(e) => setLembrar(e.target.checked)}
              />
              Manter-me conectado
            </label>
            <a
              className="help"
              href="#"
              id="preencherExemplo"
              onClick={preencherExemplo}
            >
              Usar exemplo
            </a>
          </div>

          <button id="btnEntrar" type="submit" disabled={processando}>
            {processando ? "Entrando..." : "Entrar"}
          </button>
          <p id="msg" className="msg" role="alert" aria-live="polite">
            {msg}
          </p>
        </form>

        <footer className="footer">
          <small>MVP • Projeto Integrador (UC1)</small>
        </footer>
      </section>
    </main>
  );
}

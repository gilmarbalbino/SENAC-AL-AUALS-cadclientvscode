// src/App.jsx
import { useEffect, useState } from "react";
import { obterSessao, limparSessao } from "./services/auth";
import Login from "./pages/Login";
import Clientes from "./pages/Clientes";
import "./styles/login.css";
import "./styles/app.css";

export default function App() {
  const [sessao, setSessao] = useState(null);

  useEffect(() => {
    const s = obterSessao();
    if (s) setSessao(JSON.parse(s));
  }, []);

  function handleLogout() {
    limparSessao();
    setSessao(null);
  }

  if (!sessao) {
    return <Login onLogin={setSessao} />;
  }

  return <Clientes sessao={sessao} onLogout={handleLogout} />;
}

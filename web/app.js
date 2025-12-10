// src/pages/Clientes.jsx
import { useEffect, useState } from "react";
import {
  listarClientes,
  criarCliente,
  atualizarCliente,
  excluirCliente,
  obterCliente,
} from "../services/api";

export default function Clientes({ sessao, onLogout }) {
  const [lista, setLista] = useState([]);
  const [busca, setBusca] = useState("");
  const [id, setId] = useState("");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [celular, setCelular] = useState("");
  const [obs, setObs] = useState("");
  const [msg, setMsg] = useState("");

  async function carregar(q = "") {
    try {
      const dados = await listarClientes(q);
      setLista(dados);
    } catch (e) {
      console.error(e);
      setMsg("Erro ao carregar clientes.");
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  function limparForm() {
    setId("");
    setNome("");
    setEmail("");
    setCelular("");
    setObs("");
    setMsg("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");

    const dados = {
      nome: nome.trim(),
      email: email.trim(),
      celular: celular.trim(),
      observacoes: obs.trim(),
    };

    if (!dados.nome || !dados.email || !dados.celular) {
      setMsg("Preencha nome, e-mail e celular.");
      return;
    }

    try {
      if (id) {
        await atualizarCliente(id, dados);
        setMsg("Cliente atualizado com sucesso.");
      } else {
        await criarCliente(dados);
        setMsg("Cliente criado com sucesso.");
      }
      limparForm();
      await carregar(busca.trim());
    } catch (e) {
      console.error(e);
      setMsg(e?.erro || "Erro ao salvar cliente.");
    }
  }

  async function handleEditar(idCliente) {
    setMsg("");
    try {
      const c = await obterCliente(idCliente);
      setId(c.id);
      setNome(c.nome);
      setEmail(c.email);
      setCelular(c.celular);
      setObs(c.observacoes || "");
      setMsg("Editando cliente. Altere os dados e clique em Salvar.");
    } catch (e) {
      console.error(e);
      setMsg(e?.erro || "Erro ao carregar cliente para edição.");
    }
  }

  async function handleExcluir(idCliente) {
    if (!window.confirm("Tem certeza que deseja excluir este cliente?")) return;
    setMsg("");
    try {
      await excluirCliente(idCliente);
      setMsg("Cliente excluído.");
      await carregar(busca.trim());
    } catch (e) {
      console.error(e);
      setMsg(e?.erro || "Erro ao excluir cliente.");
    }
  }

  return (
    <>
      <header>
        <h1>Cadastro de Clientes</h1>
        <button
          onClick={onLogout}
        >
          Sair ({sessao.email})
        </button>
      </header>

      <section className="card">
        <h2>Novo / Editar Cliente</h2>
        <form onSubmit={handleSubmit}>
          <input type="hidden" value={id} />

          <div className="grid">
            <label>
              Nome*
              <input
                type="text"
                placeholder="Maria Silva"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </label>
            <label>
              E-mail*
              <input
                type="email"
                placeholder="maria@exemplo.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              Celular*
              <input
                type="text"
                placeholder="(82) 99999-9999"
                required
                value={celular}
                onChange={(e) => setCelular(e.target.value)}
              />
            </label>
          </div>

          <label>
            Observações
            <textarea
              rows={2}
              placeholder="Notas rápidas..."
              value={obs}
              onChange={(e) => setObs(e.target.value)}
            />
          </label>

          <div className="actions">
            <button type="submit">Salvar</button>
            <button
              type="button"
              className="secondary"
              onClick={limparForm}
            >
              Limpar
            </button>
          </div>
          <p className="msg">{msg}</p>
        </form>
      </section>

      <section className="card">
        <h2>Clientes</h2>
        <div className="toolbar">
          <input
            type="search"
            placeholder="Buscar por nome ou email..."
            value={busca}
            onChange={(e) => {
              const termo = e.target.value;
              setBusca(termo);
              carregar(termo.trim());
            }}
          />
        </div>
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Celular</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((c) => (
              <tr key={c.id}>
                <td>{c.nome}</td>
                <td>{c.email}</td>
                <td>{c.celular}</td>
                <td>
                  <button
                    type="button"
                    className="small"
                    onClick={() => handleEditar(c.id)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="small warning"
                    onClick={() => handleExcluir(c.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
            {lista.length === 0 && (
              <tr>
                <td colSpan={4}>Nenhum cliente encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <footer>
        <small>MVP – Projeto Integrador (UC1)</small>
      </footer>
    </>
  );
}

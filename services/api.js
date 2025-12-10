// src/services/api.js
const API = "http://localhost:3000/api/clientes";

export async function listarClientes(q = "") {
  const url = q ? `${API}?q=${encodeURIComponent(q)}` : API;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Erro ao listar clientes");
  return res.json();
}

export async function criarCliente(dados) {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
  const body = await res.json();
  if (!res.ok) throw body;
  return body;
}

export async function atualizarCliente(id, dados) {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
  const body = await res.json();
  if (!res.ok) throw body;
  return body;
}

export async function excluirCliente(id) {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok && res.status !== 204) {
    const body = await res.json();
    throw body;
  }
}

export async function obterCliente(id) {
  const res = await fetch(`${API}/${id}`);
  if (!res.ok) throw await res.json();
  return res.json();
}

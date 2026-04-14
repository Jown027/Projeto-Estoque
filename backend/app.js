const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./estoque.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS fornecedores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome_empresa TEXT NOT NULL,
      cnpj TEXT NOT NULL UNIQUE,
      endereco TEXT NOT NULL,
      telefone TEXT NOT NULL,
      email TEXT NOT NULL,
      contato_principal TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome_produto TEXT NOT NULL,
      codigo_barras TEXT NOT NULL UNIQUE,
      descricao TEXT NOT NULL,
      quantidade_estoque INTEGER DEFAULT 0,
      categoria TEXT NOT NULL,
      data_validade TEXT,
      imagem TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS produto_fornecedor (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      produto_id INTEGER NOT NULL,
      fornecedor_id INTEGER NOT NULL,
      UNIQUE(produto_id, fornecedor_id)
    )
  `);
});

app.get("/", (req, res) => {
  res.send("Servidor funcionando!");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
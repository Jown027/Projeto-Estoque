const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./estoque.db", (err) => {
  if (err) {
    console.error("Erro ao abrir banco:", err.message);
  } else {
    console.log("Banco SQLite conectado.");
  }
});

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
      nome TEXT NOT NULL,
      codigo_barras TEXT UNIQUE,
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
      UNIQUE(produto_id, fornecedor_id),
      FOREIGN KEY (produto_id) REFERENCES produtos(id),
      FOREIGN KEY (fornecedor_id) REFERENCES fornecedores(id)
    )
  `);
});

module.exports = db;
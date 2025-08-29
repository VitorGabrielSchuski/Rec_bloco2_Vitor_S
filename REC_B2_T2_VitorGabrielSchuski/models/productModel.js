const db = require('./db'); // MySQL pool
const sqlite = require('./sqlite');

// MySQL functions
exports.getAll = async () => {
  const [rows] = await db.query('SELECT * FROM produtos ORDER BY id DESC');
  return rows;
};

exports.create = async (product) => {
  // Insert into MySQL
  const sql = 'INSERT INTO produtos (nome, valor, quantidade, data_aquisicao) VALUES (?, ?, ?, ?)';
  await db.execute(sql, [product.nome, product.valor, product.quantidade, product.data_aquisicao]);

  // Also insert into local SQLite for persistence alternativa
  const stmt = sqlite.prepare('INSERT INTO produtos (nome, valor, quantidade, data_aquisicao) VALUES (?, ?, ?, ?)');
  stmt.run(product.nome, product.valor, product.quantidade, product.data_aquisicao, function(err){
    if (err) console.error('Erro inserindo no SQLite:', err);
  });
  stmt.finalize();
};

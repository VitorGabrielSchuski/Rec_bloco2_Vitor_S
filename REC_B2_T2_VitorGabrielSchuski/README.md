# REC_B2_T2_VitorGabriel - Cadastro de Produtos

Projeto para a atividade recuperativa: Cadastro de Produtos com persistência em MySQL e SQLite.
Estrutura MVC com Node.js + Express e views em EJS.

## Conteúdo
- `app.js` - servidor express
- `routes/` - rotas
- `controllers/` - controladores
- `models/` - conexão com MySQL e SQLite + model de produto
- `views/` - ejs templates
- `public/` - css estático
- `scripts/create_db_laragon.txt` - script SQL para rodar no Laragon / MySQL
- `scripts/create_sqlite_instructions.txt` - instruções para SQLite
- `data/sqlite.db` - arquivo será criado automaticamente ao rodar

## Como rodar no Laragon / local
1. Instale Node.js (recomendado v18+).
2. No Laragon, garanta que o MySQL esteja ligado.
3. Crie o banco rodando o script `scripts/create_db_laragon.txt` no terminal MySQL (ou use phpMyAdmin).
4. Copie o projeto para `C:/laragon/www/REC_B2_T2_VitorGabriel` ou uma pasta de sua preferência.
5. Abra terminal na pasta do projeto e rode:
   npm install
   npm run dev
6. Abra `http://localhost:3000` e use o formulário.

## Configurações importantes
- Variáveis de ambiente permitidas:
  - MYSQL_HOST (padrão 127.0.0.1)
  - MYSQL_USER (padrão root)
  - MYSQL_PASSWORD (padrão vazio)
  - MYSQL_DATABASE (padrão cadastro_produtos_vitor)

## Nome do repositório para enviar
REC_B2_T2_VITORGABRIEL

Boa sorte! Se quiser, eu posso adaptar o projeto para outro framework front-end, adicionar fotos no cabeçalho, ou gerar o arquivo .zip pronto para baixar.

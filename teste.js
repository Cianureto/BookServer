const fs = require("fs")

const dadosAtuais = JSON.parse(fs.readFileSync("livros.json"));
const novoDados = { id: '3', nome: 'livro pica' }


fs.writeFileSync("livros.json", JSON.stringify([...dadosAtuais, novoDados]))


console.log(("livros.json", JSON.stringify([...dadosAtuais, novoDados]))
);

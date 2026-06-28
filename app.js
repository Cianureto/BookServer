const express = require('express');
const app = express();
app.use(express.json())
const port = 3000;

const rotaLivro = require("./rotas/livro")

app.use('/livros', rotaLivro)


app.listen(port,() => {
    console.log("Server rodando na porta " + port);
});
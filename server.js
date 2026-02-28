const express = require('express');
const alunoRoutes = require('./routes/aluno-routes');

const app = express();
const PORT = 3000;

app.use(express.json()); // Permite que o Express entenda JSON no body da requisição
app.use('/', alunoRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

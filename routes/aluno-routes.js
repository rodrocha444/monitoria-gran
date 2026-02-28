const express = require('express');
const router = express.Router();
const alunoController = require('../controllers/aluno-controller');

router.post('/alunos', alunoController.criarAluno); // Criar um aluno [cite: 11]
router.get('/alunos', alunoController.listarAlunos); // Listar todos os alunos [cite: 12]
router.get('/alunos/:id', alunoController.buscarAlunoPorId); // Buscar aluno por ID [cite: 13]
router.put('/alunos/:id', alunoController.atualizarAluno); // Atualizar um aluno [cite: 14]
router.delete('/alunos/:id', alunoController.deletarAluno); // Deletar um aluno [cite: 15]

module.exports = router;

const alunoService = require('../services/aluno-service');

const criarAluno = async (req, res) => {
    try {
        const novoAluno = await alunoService.criarAluno(req.body);
        res.status(201).json(novoAluno);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao criar aluno' });
    }
};

const listarAlunos = async (req, res) => {
    try {
        const alunos = await alunoService.listarAlunos();
        res.status(200).json(alunos);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao listar alunos' });
    }
};

const buscarAlunoPorId = async (req, res) => {
    try {
        const aluno = await alunoService.buscarAlunoPorId(req.params.id);
        if (!aluno) {
            return res.status(404).json({ message: 'Aluno não encontrado' });
        }
        res.status(200).json(aluno);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar aluno' });
    }
};

const atualizarAluno = async (req, res) => {
    try {
        const alunoAtualizado = await alunoService.atualizarAluno(req.params.id, req.body);
        if (!alunoAtualizado) {
            return res.status(404).json({ message: 'Aluno não encontrado' });
        }
        res.status(200).json(alunoAtualizado);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao atualizar aluno' });
    }
};

const deletarAluno = async (req, res) => {
    try {
        const sucesso = await alunoService.deletarAluno(req.params.id);
        if (!sucesso) {
            return res.status(404).json({ message: 'Aluno não encontrado' });
        }
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Erro ao deletar aluno' });
    }
};

module.exports = {
    criarAluno,
    listarAlunos,
    buscarAlunoPorId,
    atualizarAluno,
    deletarAluno
};

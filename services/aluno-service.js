const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dataPath = path.join(__dirname, '../data/alunos.json');

const lerDados = async () => {
    const data = await fs.readFile(dataPath, 'utf-8');
    return JSON.parse(data);
};

const salvarDados = async (dados) => {
    await fs.writeFile(dataPath, JSON.stringify(dados, null, 2));
};

const criarAluno = async (alunoData) => {
    const alunos = await lerDados();
    const novoAluno = {
        id: uuidv4(), // ID gerado automaticamente no formato UUID
        nomeCompleto: alunoData.nomeCompleto, // Nome completo [cite: 18]
        email: alunoData.email, // Email [cite: 19]
        dataNascimento: alunoData.dataNascimento, // Data de nascimento [cite: 20]
        curso: alunoData.curso, // Curso [cite: 21]
        matricula: alunoData.matricula // Matrícula [cite: 22]
    };
    alunos.push(novoAluno);
    await salvarDados(alunos);
    return novoAluno;
};

const listarAlunos = async () => {
    return await lerDados();
};

const buscarAlunoPorId = async (id) => {
    const alunos = await lerDados();
    return alunos.find(aluno => aluno.id === id);
};

const atualizarAluno = async (id, alunoData) => {
    const alunos = await lerDados();
    const index = alunos.findIndex(aluno => aluno.id === id);

    if (index === -1) return null;

    alunos[index] = { ...alunos[index], ...alunoData, id };
    await salvarDados(alunos);
    return alunos[index];
};

const deletarAluno = async (id) => {
    const alunos = await lerDados();
    const index = alunos.findIndex(aluno => aluno.id === id);

    if (index === -1) return false;

    alunos.splice(index, 1);
    await salvarDados(alunos);
    return true;
};

module.exports = {
    criarAluno,
    listarAlunos,
    buscarAlunoPorId,
    atualizarAluno,
    deletarAluno
};

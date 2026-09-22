// api-node/server.js - a API do Portfolio em Node (Aula 21)
const express = require('express');
const cors = require('cors');

const app = express();
const PORTA = 3000;
app.use(cors());

const projetos = [
    {
            id: 1, 
            nome: 'Portfolio Angular',
            descricao: 'Meu portfolio com Angular e Angular Material',
            tecnologias: 'Angular, TypeScript',
            link_github: null,
            ano: 2026
    },
    {
            id: 2, 
            nome: 'Ameni Agência',
            descricao: 'Projeto agência',
            tecnologias: 'Angular, TypeScript',
            link_github: null,
            ano: 2026
    },
    {
            id: 3, 
            nome: 'CL imports',
            descricao: 'Projeto imports',
            tecnologias: 'Angular, TypeScript',
            link_github: null,
            ano: 2026
    }
]

app.get('/api/projetos', (req, res) => {
    res.json(projetos);
});

app.listen(PORTA, () => {
    console.log('API no ar em http://localhost:' + PORTA);
});
import { useEffect, useState } from 'react';
import API from './api.js';
import Cabecalho from './Cabecalho.jsx';
import Contato from './Contato.jsx';
import Rodape from './Rodape.jsx';
import CardProjeto from './CardProjeto.jsx';
import projetos from './projetos.js';

function App() {
  const [projetos, setProjetos] = useState([]);
  
  async function buscarProjetos(){
    console.log('buscando projetos...');
    const resposta = await fetch(API + '/api/projetos');
    const dados = await resposta.json();
    setProjetos(dados);
  }

  useEffect(() => {
    buscarProjetos();
  }, []);

  return (
    <>
    <Cabecalho />
    <main>
      <h2>Projetos</h2>
      <div className="cards">
        {projetos.map((p) =>(
          <CardProjeto
            key={p.id}
            nome={p.nome}
            descricao={p.descricao}
            tecnologias={p.tecnologias}
            link_github={p.link_github}
            ano={p.ano}
          />
        ))}
      </div>
      <Contato />
    </main>
    <Rodape />
    </>
  );
}
export default App

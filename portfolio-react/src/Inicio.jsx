import { useEffect, useState } from 'react';
import API from './api.js';
import CardProjeto from './CardProjeto.jsx';
import Catalogo from './Catalogo.jsx';
import Contato from './Contato.jsx';

function Inicio() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    async function buscarProjetos() {
      try {
        const resposta = await fetch(API + '/api/projetos');
        if (!resposta.ok) {
          throw new Error('a API respondeu ' + resposta.status);
        }
        const dados = await resposta.json();
        setProjetos(dados);
      } catch {
        try {
          const reserva = await fetch(import.meta.env.BASE_URL + 'projetos.json');
          if (!reserva.ok) throw new Error('Reserva indisponível');
          const dados = await reserva.json();
          if (!Array.isArray(dados)) throw new Error('Reserva inválida');
          setProjetos(dados);
          setAviso('API indisponível. Exibindo uma cópia de reserva de projetos.');
        } catch {
          setErro('Não foi possível carregar projetos nem a cópia de reserva.');
        }
      } finally {
        setCarregando(false);
      }
    }
    buscarProjetos();
  }, []);

  return (
    <>
      <h2>Projetos</h2>
      {carregando && <p>Carregando projetos...</p>}
      {erro && <p className="erro">{erro}</p>}
      {aviso && <p className="aviso">{aviso}</p>}
      {!carregando && !erro && projetos.length === 0 && <p>Nenhum projeto cadastrado.</p>}
      <div className="cards">
        {projetos.map((p) => (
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
      <Catalogo />
      <Contato />
    </>
  );
}

export default Inicio;

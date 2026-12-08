import { useEffect, useState } from 'react';
import API from './api.js';

function Catalogo() {
  const [tecnologias, setTecnologias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    async function buscarTecnologias() {
      try {
        const resposta = await fetch(API + '/api/tecnologias');
        if (!resposta.ok) throw new Error('a API respondeu ' + resposta.status);
        setTecnologias(await resposta.json());
      } catch {
        try {
          const reserva = await fetch(import.meta.env.BASE_URL + 'tecnologias.json');
          if (!reserva.ok) throw new Error('Reserva indisponível');
          const dados = await reserva.json();
          if (!Array.isArray(dados)) throw new Error('Reserva inválida');
          setTecnologias(dados);
          setAviso('API indisponível. Exibindo uma cópia de reserva de tecnologias.');
        } catch {
          setErro('Não foi possível carregar tecnologias nem a cópia de reserva.');
        }
      } finally {
        setCarregando(false);
      }
    }
    buscarTecnologias();
  }, []);

  return (
    <section className="catalogo">
      <h2>Catálogo de tecnologias</h2>
      {carregando && <p>Carregando tecnologias...</p>}
      {erro && <p className="erro">{erro}</p>}
      {aviso && <p className="aviso">{aviso}</p>}
      {!carregando && !erro && tecnologias.length === 0 && <p>Nenhuma tecnologia cadastrada.</p>}
      <ul>
        {tecnologias.map((t) => (
          <li key={t.id}>{t.nome} · {t.categoria}</li>
        ))}
      </ul>
    </section>
  );
}

export default Catalogo;

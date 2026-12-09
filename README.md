<div align="center">

# 🟣 Joice Martins — Portfólio

**Portfólio pessoal desenvolvido com Angular e Angular Material**
Curso Técnico em Informática Integrado ao Ensino Médio · IFPR CRPG

[![Angular](https://img.shields.io/badge/Angular-17+-dd0031?style=flat-square&logo=angular)](https://angular.io)
[![Material](https://img.shields.io/badge/Angular_Material-blue?style=flat-square&logo=angular)](https://material.angular.io)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

</div>

---

## 📌 Sobre o projeto

Este portfólio foi criado para apresentar minha trajetória, projetos e habilidades na área de tecnologia.
Desenvolvido com **Angular 17+** e **Angular Material**, com navegação por rotas e design responsivo.

---

## 📄 Páginas

| Página | Descrição |
|--------|-----------|
| 🏠 Início | Apresentação pessoal com cards de tecnologias |
| 👩‍💻 Sobre | Trajetória, interesses e informações pessoais |
| 📁 Projetos | Cards com projetos reais linkados ao GitHub |
| ✉️ Contato | Formulário com validação e envio por e-mail |

---

## ✨ Funcionalidades

- ✅ Navegação por rotas sem recarregar a página
- ✅ Link ativo destacado no menu com `routerLinkActive`
- ✅ Menu lateral responsivo com `mat-sidenav` (hambúrguer no celular)
- ✅ Formulário de contato com `ReactiveFormsModule` e validação
- ✅ Design consistente com identidade visual própria

---

## 🛠️ Tecnologias

- **Angular 17+**
- **Angular Material**
- **TypeScript**
- **CSS**

---

## ⚙️ Ambiente de desenvolvimento

| Ferramenta | Versão | Verificar |
|------------|--------|-----------|
| Node.js | v20.x.x | `node -v` |
| npm | v10.x.x | `npm -v` |
| Angular CLI | v18.x.x | `ng version` |

---

## 🚀 Como rodar o projeto

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
ng serve --host 0.0.0.0
```

Acesse em **http://localhost:4200**

---

## 📦 Histórico de etapas

### Etapa 1 — Ambiente
Configuração do ambiente de desenvolvimento, instalação do Angular CLI e Angular Material.

### Etapa 2 — Componentes, Navegação e Rotas
Criação dos 4 componentes de página, barra de navegação, roteamento e menu responsivo com `mat-sidenav`.

### Etapa 3 — API PHP + MariaDB
Criação da API REST com PHP e MariaDB: banco de dados `dwii_db`, endpoints `/api/projetos.php` e `/api/tecnologias.php` servindo JSON, filtro por `status`, endpoint de detalhe por `id` com `prepare()` e tratamento de erro com `http_response_code()`.

---

## 🗄️ API (Back-end PHP + MariaDB)

### Pré-requisitos
- MariaDB rodando com usuário `dwii_user` e banco `dwii_db`

### 1. Criar o banco
```bash
sudo mariadb < sql/setup.sql  # somente em banco novo: apaga dwii_db existente
```

### 2. Subir o servidor PHP
```bash
/usr/bin/php -S 0.0.0.0:8000
```

### 3. Endpoints disponíveis

| Endpoint | Método | Descrição |
|----------|--------|-----------|
| `/api/projetos.php` | GET | Lista projetos publicados |
| `/api/projetos.php?id=1` | GET | Detalhe de um projeto |
| `/api/tecnologias.php` | GET | Lista tecnologias ativas |

---

### 4. Testes da API (CRUD)

Os quatro testes abaixo comprovam o funcionamento do back-end antes da integração com o front-end.

#### GET — Listar projetos

```bash
curl -i http://localhost:8000/api/projetos.php
```

**Resposta:**

```text
HTTP/1.1 200 OK
```

#### POST — Criar projeto

```bash
curl -i -X POST http://localhost:8000/api/projetos.php \
-H "Content-Type: application/json" \
-d '{"nome":"Projeto de teste","ano":2026}'
```

**Resposta:**

```text
HTTP/1.1 201 Created
```

#### PUT — Atualizar projeto

```bash
curl -i -X PUT "http://localhost:8000/api/projetos.php?id=5" \
-H "Content-Type: application/json" \
-d '{"nome":"Projeto de teste (editado)","ano":2026}'
```

**Resposta:**

```text
HTTP/1.1 200 OK

{"mensagem":"Projeto atualizado"}
```

#### DELETE — Excluir projeto

```bash
curl -i -X DELETE "http://localhost:8000/api/projetos.php?id=5"
```

**Resposta:**

```text
HTTP/1.1 204 No Content
```

O projeto foi removido com sucesso. Ao executar novamente o mesmo comando, a API retornou:

```text
HTTP/1.1 404 Not Found

{"erro":"Projeto não encontrado"}
```

## 🎯 Autoavaliação

**Conceito pretendido: B**

* **R1 (API decide pelo verbo):** `api/projetos.php` linhas **35-57** (GET), **64-105** (POST), **112 em diante** (PUT) e bloco DELETE.
* **R1 (erros 400/404/405):** `api/projetos.php` linhas **71-80** (POST com erro 400) e **114-123** (PUT sem ID com erro 400). Os demais tratamentos estão nos blocos de PUT, DELETE e método não permitido.
* **R1 (pré-voo CORS):** `api/projetos.php` linhas **19-23**, onde o método `OPTIONS` recebe status `204`.
* **R2 (tela de gestão pelo service):** `portfolio-angular/src/app/gestao/gestao.ts` — o componente utiliza `ProjetoService` para listar, criar, atualizar e excluir projetos.
* **R2 (campo status):** `portfolio-angular/src/app/gestao/gestao.html` — campo `select` com as opções `Rascunho` e `Publicado`.
* **R2 (status gravado na API):** `api/projetos.php` linhas **82-95** no POST e bloco UPDATE do PUT, onde o campo `status` é enviado ao banco.
* **R2 (gestão mostra rascunhos e publicados):** `api/projetos.php` linhas **35-57**, pois o GET retorna o campo `status` e não filtra somente os publicados.
* **R2 (página pública mostra somente publicados):** `portfolio-angular/src/app/projetos/projetos.ts` — filtro `p.status === 'publicado'`.
* **R3 (lista atualiza sem F5):** `portfolio-angular/src/app/gestao/gestao.ts` — depois de salvar, chama `carregar()` novamente; depois de excluir, remove o projeto do array local.
* **R4 (um endereço, quatro ações):** `README.md`, seção **"Um endereço, quatro ações"**.
* **R4 (estratégia de atualização):** `README.md`, seção **"Estratégia de atualização da lista"**.
* **R5 (execução do projeto):** `README.md`, seção **"Como rodar"**.

### Um endereço, quatro ações

A API utiliza o mesmo endereço para as operações porque o método HTTP define o que será feito. O `GET` consulta, o `POST` cria, o `PUT` atualiza e o `DELETE` remove um projeto.

### Estratégia de atualização da lista

Depois de criar ou editar um projeto, a lista é buscada novamente pela API para garantir que os dados exibidos estejam sincronizados com o banco. Depois de excluir, o item é removido diretamente do array local para atualizar a tela imediatamente e evitar uma requisição desnecessária.

### 🎯 Conceito

Considero que meu projeto alcança o conceito **B**, pois a API implementa as operações de CRUD, a tela de gestão permite criar, editar e excluir projetos, o status diferencia rascunhos de publicados e a página pública exibe somente projetos publicados. A lista também é atualizada sem necessidade de recarregar a página.


---
## API em Node (Aula 21)

Uma segunda versão da API, em JavaScript, na pasta `api-node/`.
O contrato de `GET /api/projetos` e o mesmo do `api/projetos.php`.

Como rodar:

    cd api-node

    npm install

    node server.js

A API sobe em http://localhost:3000. Teste com:

    curl -i http://localhost:3000/api/projetos

---
<div align="center">
  Feito por <strong>Joice Martins</strong>
</div>

### Aula 24: a tranca — API em Node

As rotas públicas de consulta não exigem token. Escritas em projetos e tecnologias e a listagem completa de projetos exigem um JWT no cabeçalho Authorization. O token expira em 1 hora, limitando o tempo de uso caso seja exposto. A assinatura usa JWT_SECRET quando configurado no ambiente; caso contrário, a API gera uma chave aleatória ao iniciar, e os tokens anteriores deixam de valer após reinício. Email inexistente e senha incorreta recebem a mesma mensagem, para não indicar quais emails estão cadastrados.

### Como rodar a API e o front React

1. Inicie o MariaDB: sudo service mariadb start. Para criar o banco do zero, execute sudo mariadb < sql/setup.sql a partir da raiz. **Atenção:** esse script apaga e recria dwii_db; não o execute se precisar preservar os dados existentes. Para criar a tabela de usuários quando ela ainda não existir, execute sudo mariadb dwii_db < sql/usuarios.sql.
2. No terminal, instale as dependências da API e crie um usuário apenas se o email ainda não estiver cadastrado:

```bash
cd api-node
npm install
read -r -s -p "Digite a senha: " SENHA; echo
node criar-usuario.js "seu-email@exemplo.com" "$SENHA"
unset SENHA
node server.js
```

3. No Codespaces, marque a porta 3000 como Public ao acessar a API de outro endereço. Copie a URL HTTPS da porta. Em portfolio-react/.env, configure VITE_API_URL=https://ENDERECO-DA-PORTA-3000 sem barra final; localmente use VITE_API_URL=http://localhost:3000. Não coloque credenciais nesse arquivo. O arquivo api.js lê VITE_API_URL. Após alterar o .env, reinicie o Vite e gere novamente a publicação quando necessário.
4. Em outro terminal:

```bash
cd portfolio-react
npm install
npm run dev
```

Abra o endereço informado pelo Vite. O banco e a API precisam estar ligados para login e gestão.

### Telas do React

| Endereço ou tela | Conteúdo e pedido à API | Token |
| --- | --- | --- |
| / — Início | Projetos: GET /api/projetos; catálogo: GET /api/tecnologias. Na falha, usa projetos.json e tecnologias.json de public/. | Não |
| /gestao — login | POST /api/login; o token recebido fica em localStorage. | Não no login |
| /gestao — projetos | GET /api/projetos/todos; POST /api/projetos; PUT e DELETE /api/projetos/:id. | Sim, Bearer |
| Endereço inexistente | Página não encontrada com link para voltar. | Não |

Limites: o formulário de contato apenas apresenta os dados na tela, sem enviá-los; com a API indisponível não é possível entrar nem alterar projetos. A cópia de reserva é estática e pode ficar desatualizada até que os arquivos JSON sejam atualizados.

### Aula 29: o portfólio publicado

Site: https://mrtinssj.github.io/portfolio-angular/ . O GitHub Pages serve a pasta docs/; o React usa a base /portfolio-angular/. O arquivo docs/404.html permite abrir diretamente uma rota desconhecida e exibir a página não encontrada. O banco e a API precisam continuar ligados no Codespace para as funções online; com a API fora do ar, o Início avisa e apresenta os arquivos de reserva.

Para gerar novamente após alterações no front:

```bash
cd portfolio-react
npm run publicar
cd ..
git add portfolio-react docs
git commit -m "Atualiza portfolio publicado"
git push
```

### Testes das alterações e testes da tranca

Testes executados no Codespace em 08/12/2026, com MariaDB e API ativos. Os comandos abaixo mostram a primeira linha e o corpo das respostas. Os registros e a conta temporária usados nos testes foram removidos ao final. O token foi omitido; o resultado 204 não possui corpo. A resposta de projetos da gestão foi omitida por poder conter rascunhos.

### Listar projetos

```bash
curl -i http://localhost:3000/api/projetos
```

```http
HTTP/1.1 200 OK
[{"id":1,"nome":"Noimann Imports","descricao":"Aplicativo para loja de importados desenvolvido para projeto escolar.","tecnologias":"Mobile, E-commerce","link_github":"https://github.com/mrtinssj/AppTemplate2026","ano":2026},{"id":2,"nome":"Agencia de Marketing","descricao":"Projeto da minha futura agencia focada em solucoes digitais.","tecnologias":"Marketing Digital, Web","link_github":"https://github.com/mrtinssj/agencia","ano":2026},{"id":4,"nome":"Runora Template","descricao":"Interface de aplicativo exclusiva para Smartwatch.","tecnologias":"UI/UX, Smartwatch","link_github":"https://github.com/mrtinssj/RunoraTemplate","ano":2026},{"id":9,"nome":"Projeto de teste","descricao":"","tecnologias":"","link_github":"","ano":2026},{"id":10,"nome":"teste-projeto","descricao":"","tecnologias":"","link_github":"","ano":2026},{"id":11,"nome":"mais-um-teste","descricao":"","tecnologias":"","link_github":"","ano":2026},{"id":3,"nome":"Projeto PHP","descricao":"Sistema desenvolvido no trimestre passado utilizando PHP e Banco de Dados.","tecnologias":"PHP, MariaDB, Backend","link_github":"https://github.com/mrtinssj/2026-DWII","ano":2025}]
```

### Listar tecnologias

```bash
curl -i http://localhost:3000/api/tecnologias
```

```http
HTTP/1.1 200 OK
[{"id":2,"nome":"CSS","categoria":"Frontend","descricao":"Linguagem de estilos para apresentacao visual.","ano_criacao":1996},{"id":1,"nome":"HTML","categoria":"Frontend","descricao":"Linguagem de marcacao para estrutura de paginas.","ano_criacao":1993},{"id":3,"nome":"JavaScript","categoria":"Frontend","descricao":"Linguagem de programacao para o navegador.","ano_criacao":1995},{"id":6,"nome":"Git","categoria":"DevOps","descricao":"Sistema de controle de versao distribuido.","ano_criacao":2005},{"id":5,"nome":"MariaDB","categoria":"Banco de Dados","descricao":"SGBD relacional open-source.","ano_criacao":2009},{"id":4,"nome":"PHP","categoria":"Backend","descricao":"Linguagem server-side para web dinamica.","ano_criacao":1994}]
```

### Login sem campos

```bash
curl -i -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d "{}"
```

```http
HTTP/1.1 400 Bad Request
{"erro":"Informe email e senha"}
```

### Email inexistente

```bash
curl -i -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d "{\"email\":\"inexistente@example.invalid\",\"senha\":\"incorreta\"}"
```

```http
HTTP/1.1 401 Unauthorized
{"erro":"Email ou senha invalidos"}
```

### Senha incorreta

```bash
curl -i -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d "{\"email\":\"teste-51612377510027@example.invalid\",\"senha\":\"incorreta\"}"
```

```http
HTTP/1.1 401 Unauthorized
{"erro":"Email ou senha invalidos"}
```

### Login válido

```bash
curl -i -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d "{\"email\":\"teste-51612377510027@example.invalid\",\"senha\":\"<senha>\"}"
```

```http
HTTP/1.1 200 OK
{"token":"<token omitido>"}
```

### POST sem token

```bash
curl -i -X POST http://localhost:3000/api/projetos
```

```http
HTTP/1.1 401 Unauthorized
{"erro":"Token ausente"}
```

### Token inválido

```bash
curl -i -X POST http://localhost:3000/api/projetos -H "Authorization: Bearer invalido" -H "Content-Type: application/json" -d "{}"
```

```http
HTTP/1.1 401 Unauthorized
{"erro":"Token invalido ou expirado"}
```

### Projetos para gestão

```bash
curl -i -X GET http://localhost:3000/api/projetos/todos -H "Authorization: Bearer $TOKEN"
```

```http
HTTP/1.1 200 OK
<corpo omitido: pode conter rascunhos>
```

### Projetos para gestão sem token

```bash
curl -i -X GET http://localhost:3000/api/projetos/todos
```

```http
HTTP/1.1 401 Unauthorized
{"erro":"Token ausente"}
```

### Criar projeto

```bash
curl -i -X POST http://localhost:3000/api/projetos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d "{\"nome\":\"Projeto temporário de teste\",\"descricao\":\"Registro de teste\",\"tecnologias\":\"React\",\"ano\":2026,\"link_github\":\"https://github.com/\"}"
```

```http
HTTP/1.1 201 Created
{"id":12}
```

### Consultar projeto

```bash
curl -i -X GET http://localhost:3000/api/projetos/12
```

```http
HTTP/1.1 200 OK
{"id":12,"nome":"Projeto temporário de teste","descricao":"Registro de teste","tecnologias":"React","link_github":"https://github.com/","ano":2026}
```

### Alterar projeto

```bash
curl -i -X PUT http://localhost:3000/api/projetos/12 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d "{\"nome\":\"Projeto temporário editado\",\"ano\":2026}"
```

```http
HTTP/1.1 200 OK
{"mensagem":"Projeto atualizado"}
```

### Excluir projeto

```bash
curl -i -X DELETE http://localhost:3000/api/projetos/12 -H "Authorization: Bearer $TOKEN"
```

```http
HTTP/1.1 204 No Content

```

### Criar tecnologia

```bash
curl -i -X POST http://localhost:3000/api/tecnologias -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d "{\"nome\":\"Tecnologia temporária de teste\",\"categoria\":\"Teste\",\"ano_criacao\":2026}"
```

```http
HTTP/1.1 201 Created
{"id":7}
```

### Alterar tecnologia

```bash
curl -i -X PUT http://localhost:3000/api/tecnologias/7 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d "{\"nome\":\"Tecnologia temporária editada\"}"
```

```http
HTTP/1.1 200 OK
{"mensagem":"Tecnologia atualizada"}
```

### Excluir tecnologia

```bash
curl -i -X DELETE http://localhost:3000/api/tecnologias/7 -H "Authorization: Bearer $TOKEN"
```

```http
HTTP/1.1 204 No Content

```

### Rotas da API Node

| Rota | Verbo | Precisa de token? |
| --- | --- | --- |
| /api/projetos | GET | Não |
| /api/projetos/:id | GET | Não |
| /api/projetos/todos | GET | Sim |
| /api/projetos | POST | Sim |
| /api/projetos/:id | PUT, DELETE | Sim |
| /api/tecnologias | GET | Não |
| /api/tecnologias | POST | Sim |
| /api/tecnologias/:id | PUT, DELETE | Sim |

### O que esta API ainda não faz

- Não envia emails para recuperar senhas.
- Não oferece endpoint para cadastro público de usuários; a criação é feita pelo script no terminal.

Uma chave de assinatura escrita no servidor e publicada no GitHub pode ser lida e usada para fabricar tokens. Por isso ela não deve ir para produção. O GitHub Pages da Aula 29 entrega arquivos públicos e não é um lugar para guardar segredos; a chave deve permanecer no ambiente privado da API.

### Segurança da gestão

Esconder a tela não protege os dados, porque alguém pode enviar pedidos diretamente à API. Quem verifica o token e bloqueia pedidos sem autorização é o middleware da API.

### Com a API e sem a API

| Tela | Com a API | Sem a API |
| --- | --- | --- |
| Início | Projetos e tecnologias vindos do banco. | Projetos e tecnologias das cópias de reserva, com avisos. |
| Gestão | Login e gestão de projetos com token. | Exibe aviso de que a API está indisponível; não é possível entrar ou salvar. |

Um projeto novo aparece sem publicar de novo porque o navegador consulta os dados atuais da API. Uma alteração no CSS exige novo build e publicação porque o GitHub Pages entrega os arquivos estáticos gerados anteriormente.

### DELETE sem token

```bash
curl -i -X DELETE http://localhost:3000/api/projetos/999999
```

```http
HTTP/1.1 401 Unauthorized
{"erro":"Token ausente"}
```

### Teste da gestão no site publicado

Com a API ativa e a porta 3000 pública, foram testados no navegador o login, a listagem, o cadastro, a edição, a exclusão de um projeto temporário e a saída da gestão. A conta e o projeto de teste foram removidos. O ícone da aba usa o arquivo portfolio-react/public/joice.svg.

### Testes de lista vazia e sessão expirada

Em uma cópia isolada do front, usei uma API simulada que respondeu com listas vazias: o Início exibiu “Nenhum projeto cadastrado” e o catálogo mostrou que não havia tecnologias. Também simulei uma resposta 401 ao salvar: a gestão voltou ao login com aviso de sessão expirada. Ao retornar à gestão, o login continuou sendo solicitado. Os dados reais não foram alterados.

### Autoavaliação das entregas

Conceito pretendido: A, sujeito à avaliação do professor. Evidências: API e autenticação em api-node/server.js e testes acima; telas e chamadas em portfolio-react/src/; publicação, arquivos de reserva e rota não encontrada na pasta docs/ e no site indicado.

Utilizei IA como apoio nas correções do código, nos testes e na organização do README.

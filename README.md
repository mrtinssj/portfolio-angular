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
mariadb -u dwii_user -pdwii2026 < sql/setup.sql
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

### Aula 24: a tranca

Quem escreve precisa de um token. Antes do primeiro uso, crie a tabela e o dono:

    sudo mariadb dwii_db < sql/usuarios.sql
    cd api-node
    npm install
    node criar-usuario.js dono@portfolio.dev portfolio2026

Login e escrita com o token:

    curl -i -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email":"dono@portfolio.dev","senha":"portfolio2026"}'
    curl -i -X POST http://localhost:3000/api/projetos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome":"Projeto com tranca","ano":2026}'
    curl -i -X PUT http://localhost:3000/api/projetos/8 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome":"Projeto com tranca (editado)","ano":2026}'

    ### Aula 28: rotas, login e cadastro
​
O front tem dois enderecos: `/` (o Portfolio) e `/gestao` (a area de gestao). Quem troca a tela e o React Router.
Na gestao, o login pede o token para a API (`POST /api/login`), guarda no navegador e manda no cabecalho
`Authorization` quando cadastra um projeto (`POST /api/projetos`).
​
Para entrar, o usuario precisa existir no banco (Aula 24):
​
    cd api-node
    node criar-usuario.js email senha

    ### Aula 29: o Portfolio publicado
​
Site: https://mrtinssj.github.io/2026-DWII-portfolio-angular/
​
O front publicado mora no GitHub Pages, que serve a pasta `docs/` deste repositorio. A API e o banco continuam
no Codespace: com o Codespace desligado, o site abre e avisa que nao conseguiu carregar os projetos.
​
Para publicar de novo depois de mudar o front:
​
    cd portfolio-react
    npm run publicar
    cd ..
    git add docs portfolio-react
    git commit -m "Publica o Portfolio"
    git push
​
Antes de mostrar o site para alguem: abrir o Codespace, subir o banco e a API, e por a porta 3000 em Public
(ela volta para Private quando o Codespace reinicia).
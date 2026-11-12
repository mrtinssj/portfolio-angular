<?php

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Erros do PHP/banco retornam como JSON
set_exception_handler(function ($e) {
    http_response_code(500);

    echo json_encode([
        'erro' => 'Falha no servidor: ' . $e->getMessage()
    ]);

    exit;
});

// CORS - pré-voo
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require __DIR__ . '/../conexao.php';

$metodo = $_SERVER['REQUEST_METHOD'];
$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;


/* =========================
   GET - LISTAR
   ========================= */

if ($metodo === 'GET') {

    // A gestão precisa receber TODOS:
    // publicados e rascunhos.
    $sql = "SELECT 
                id,
                nome,
                descricao,
                tecnologias,
                link_github,
                ano,
                status
            FROM projetos
            ORDER BY ano DESC, id";

    $stmt = $pdo->query($sql);

    $projetos = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($projetos);

    exit;
}


/* =========================
   POST - CRIAR
   ========================= */

if ($metodo === 'POST') {

    $dados = json_decode(
        file_get_contents('php://input'),
        true
    );

    if (!$dados || empty($dados['nome'])) {

        http_response_code(400);

        echo json_encode([
            'erro' => 'Informe pelo menos o nome do projeto'
        ]);

        exit;
    }

    $sql = "INSERT INTO projetos
            (nome, descricao, tecnologias, link_github, ano, status)
            VALUES (?, ?, ?, ?, ?, ?)";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        $dados['nome'],
        $dados['descricao'] ?? '',
        $dados['tecnologias'] ?? '',
        $dados['link_github'] ?? '',
        $dados['ano'] ?? date('Y'),
        $dados['status'] ?? 'rascunho'
    ]);

    http_response_code(201);

    echo json_encode([
        'id' => (int) $pdo->lastInsertId(),
        'mensagem' => 'Projeto criado'
    ]);

    exit;
}


/* =========================
   PUT - ATUALIZAR
   ========================= */

if ($metodo === 'PUT') {

    if ($id <= 0) {

        http_response_code(400);

        echo json_encode([
            'erro' => 'PUT exige o id na URL: ?id=NN'
        ]);

        exit;
    }

    $dados = json_decode(
        file_get_contents('php://input'),
        true
    );

    if (!$dados || empty($dados['nome'])) {

        http_response_code(400);

        echo json_encode([
            'erro' => 'Informe pelo menos o nome do projeto'
        ]);

        exit;
    }

    $sql = "UPDATE projetos
            SET nome = ?,
                descricao = ?,
                tecnologias = ?,
                link_github = ?,
                ano = ?,
                status = ?
            WHERE id = ?";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        $dados['nome'],
        $dados['descricao'] ?? '',
        $dados['tecnologias'] ?? '',
        $dados['link_github'] ?? '',
        $dados['ano'] ?? date('Y'),
        $dados['status'] ?? 'rascunho',
        $id
    ]);

    if ($stmt->rowCount() === 0) {

        // Pode ser que o projeto não exista
        $verificar = $pdo->prepare(
            'SELECT id FROM projetos WHERE id = ?'
        );

        $verificar->execute([$id]);

        if (!$verificar->fetch()) {

            http_response_code(404);

            echo json_encode([
                'erro' => 'Projeto não encontrado'
            ]);

            exit;
        }
    }

    http_response_code(200);

    echo json_encode([
        'id' => $id,
        'mensagem' => 'Projeto atualizado'
    ]);

    exit;
}


/* =========================
   DELETE - EXCLUIR
   ========================= */

if ($metodo === 'DELETE') {

    if ($id <= 0) {

        http_response_code(400);

        echo json_encode([
            'erro' => 'DELETE exige o id na URL: ?id=N'
        ]);

        exit;
    }

    $stmt = $pdo->prepare(
        'DELETE FROM projetos WHERE id = ?'
    );

    $stmt->execute([$id]);

    if ($stmt->rowCount() === 0) {

        http_response_code(404);

        echo json_encode([
            'erro' => 'Projeto não encontrado'
        ]);

        exit;
    }

    // DELETE retorna 204 sem conteúdo
    http_response_code(204);

    exit;
}


/* =========================
   MÉTODO NÃO PERMITIDO
   ========================= */

http_response_code(405);

echo json_encode([
    'erro' => 'Método não permitido'
]);

exit;
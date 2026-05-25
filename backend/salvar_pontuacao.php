<?php
require_once 'config.php';
// Recebe os dados do POST
$dados = json_decode(file_get_contents('php://input'), true);
// Valida os dados recebidos
if (!$dados || !isset($dados['nome']) || !isset($dados['pontuacao'])) {
 echo json_encode([
 'success' => false,
 'message' => 'Dados inválidos. Envie nome e pontuação.'
 ]);
 exit;
}
$nome = trim($dados['nome']);
$pontuacao = (int)$dados['pontuacao'];
$data_jogo = date('Y-m-d H:i:s');
// Valida o nome (2 a 50 caracteres, apenas letras e números)
if (strlen($nome) < 2 || strlen($nome) > 50) {
 echo json_encode([
 'success' => false,
 'message' => 'O nome deve ter entre 2 e 50 caracteres.'
 ]);
 exit;
}
// Valida a pontuação
if ($pontuacao <= 0) {
 echo json_encode([
 'success' => false,
 'message' => 'Pontuação inválida.'
 ]);
 exit;
}
try {
 $pdo = conectarBanco();

 if (!$pdo) {
 throw new Exception('Erro de conexão com o banco de dados');
 }

 // Insere a pontuação no banco
 $sql = "INSERT INTO pontuacoes (nome_jogador, pontuacao, data_jogo) VALUES (:nome,
:pontuacao, :data_jogo)";
 $stmt = $pdo->prepare($sql);
 $stmt->execute([
 ':nome' => $nome,
 ':pontuacao' => $pontuacao,
 ':data_jogo' => $data_jogo
 ]);

 echo json_encode([
 'success' => true,
 'message' => 'Pontuação salva com sucesso!',
 'id' => $pdo->lastInsertId()
 ]);

} catch (Exception $e) {
 echo json_encode([
 'success' => false,
 'message' => 'Erro ao salvar pontuação: ' . $e->getMessage()
 ]);
}
?>
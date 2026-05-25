<?php
require_once 'config.php';
// Parâmetros opcionais
$limite = isset($_GET['limite']) ? (int)$_GET['limite'] : 10;
$limite = min($limite, 50); // Limita a no máximo 50 registros
try {
 $pdo = conectarBanco();

 if (!$pdo) {
 throw new Exception('Erro de conexão com o banco de dados');
 }
// Busca as maiores pontuações
 $sql = "SELECT nome_jogador, pontuacao, DATE_FORMAT(data_jogo, '%d/%m/%Y %H:%i') as
data_formatada
 FROM pontuacoes
 ORDER BY pontuacao DESC, data_jogo DESC
 LIMIT :limite";

 $stmt = $pdo->prepare($sql);
 $stmt->bindValue(':limite', $limite, PDO::PARAM_INT);
 $stmt->execute();

 $ranking = $stmt->fetchAll();
 // Busca estatísticas adicionais
 $sql_stats = "SELECT
 COUNT(*) as total_jogadores,
 MAX(pontuacao) as maior_pontuacao,
 AVG(pontuacao) as media_pontuacao,
 COUNT(DISTINCT DATE(data_jogo)) as dias_com_jogo
 FROM pontuacoes";

 $stats = $pdo->query($sql_stats)->fetch();
 echo json_encode([
 'success' => true,
 'ranking' => $ranking,
 'estatisticas' => [
 'total_partidas' => (int)$stats['total_jogadores'],
 'recorde_geral' => (int)$stats['maior_pontuacao'],
 'media_pontos' => round($stats['media_pontuacao'], 1),
 'dias_atividade' => (int)$stats['dias_com_jogo']
 ]
 ]);

} catch (Exception $e) {
 echo json_encode([
 'success' => false,
 'message' => 'Erro ao buscar ranking: ' . $e->getMessage(),
 'ranking' => [],
 'estatisticas' => []
 ]);
}
?>
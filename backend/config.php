<?php
// Configuração do banco de dados
define('DB_HOST', 'localhost');
define('DB_NAME', 'jogo_cobrinha');
define('DB_USER', 'root'); // Usuário do MySQL
define('DB_PASS', ''); // Senha do MySQL (deixe vazio para XAMPP)
// Configuração de CORS para permitir requisições do frontend
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=utf-8");
// Função para conectar ao banco
function conectarBanco() {
 try {
 $pdo = new PDO(
 "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
 DB_USER,
 DB_PASS,
 [
 PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
 PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
 PDO::ATTR_EMULATE_PREPARES => false
 ]
 );
 return $pdo;
 } catch (PDOException $e) {
 return null;
 }
}
// Testa a conexão ao carregar o arquivo
$teste_conexao = conectarBanco();
if (!$teste_conexao) {
 error_log("Erro ao conectar ao banco de dados: " . $e->getMessage());
}
?>

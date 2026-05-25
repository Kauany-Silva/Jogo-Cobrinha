-- Cria o banco de dados (se não existir)
CREATE DATABASE IF NOT EXISTS jogo_cobrinha;

USE jogo_cobrinha;

-- Cria a tabela de pontuações
CREATE TABLE IF NOT EXISTS pontuacoes (

 id INT AUTO_INCREMENT PRIMARY KEY,
 nome_jogador VARCHAR(50) NOT NULL,
 pontuacao INT NOT NULL,
 data_jogo DATETIME NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Índice para busca mais rápida por pontuação
CREATE INDEX idx_pontuacao ON pontuacoes(pontuacao DESC);
CREATE INDEX idx_data ON pontuacoes(data_jogo);
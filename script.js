const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreElement = document.getElementById("score");
const gridSize = 20;
const tileCount = canvas.width / gridSize;
let snake = [{ x: 10, y: 10 }];
let velocityX = 0;
let velocityY = 0;
let food = { x: 15, y: 15 };
let score = 0;
let gameInterval;
let jogoAtivo = true;
// URL do backend (ajuste conforme sua estrutura de pastas)
const API_URL = "backend/";
// Carrega o ranking ao iniciar
carregarRanking();
// Atualiza o ranking a cada 30 segundos
setInterval(carregarRanking, 30000);
function gameLoop() {
 if (!jogoAtivo) return;

 moveSnake();
 if (checkGameOver()) {
 jogoAtivo = false;
 clearInterval(gameInterval);
 mostrarModalGameOver();
 return;
 }
 clearCanvas();
 drawFood();
 drawSnake();
}
function clearCanvas() {
 ctx.fillStyle = "#111";
 ctx.fillRect(0, 0, canvas.width, canvas.height);
}
function drawSnake() {
 ctx.fillStyle = "lime";
 snake.forEach(part => {
 ctx.fillRect(part.x * gridSize, part.y * gridSize, gridSize - 2, gridSize - 2);
 });
}
function moveSnake() {
 const head = { x: snake[0].x + velocityX, y: snake[0].y + velocityY };
 snake.unshift(head);
 if (head.x === food.x && head.y === food.y) {
 score += 10;
 scoreElement.innerText = score;
 generateFood();
 } else {
 snake.pop();
 }
}
function generateFood() {
 do {
 food.x = Math.floor(Math.random() * tileCount);
 food.y = Math.floor(Math.random() * tileCount);
 } while (snake.some(segment => segment.x === food.x && segment.y === food.y));
}
function drawFood() {
 ctx.fillStyle = "red";
 ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
}
function checkGameOver() {
 if (snake[0].x < 0 || snake[0].x >= tileCount || snake[0].y < 0 || snake[0].y >= tileCount) {
 return true;
 }
 for (let i = 1; i < snake.length; i++) {
 if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
 return true;
 }
 }
 return false;
}
function resetGame() {
 snake = [{ x: 10, y: 10 }];
 velocityX = 0;
 velocityY = 0;
 score = 0;
 scoreElement.innerText = score;
 generateFood();
 jogoAtivo = true;

 if (gameInterval) clearInterval(gameInterval);
 gameInterval = setInterval(gameLoop, 100);
}
function mostrarModalGameOver() {
 document.getElementById("pontuacaoFinal").innerText = score;
 document.getElementById("modalNome").style.display = "flex";
}
function salvarPontuacao() {
 const nome = document.getElementById("nomeJogador").value.trim();

 if (nome === "") {
 alert("Por favor, digite seu nome!");
 return;
 }

 if (nome.length < 2) {
 alert("O nome deve ter pelo menos 2 caracteres!");
 return;
 }

 // Salva a pontuação no backend
 fetch(API_URL + "salvar_pontuacao.php", {
 method: "POST",
 headers: {
 "Content-Type": "application/json"
 },
 body: JSON.stringify({
 nome: nome,
 pontuacao: score
 })
 })
 .then(response => response.json())
 .then(data => {
 if (data.success) {
 alert(`✅ Pontuação salva! ${data.message}`);
 fecharModal();
 carregarRanking(); // Atualiza o ranking
 resetGame(); // Reinicia o jogo
 } else {
 alert(`❌ Erro: ${data.message}`);
 fecharModal();
 resetGame();
 }
 })
 .catch(error => {
 console.error("Erro:", error);
 alert("❌ Erro ao salvar pontuação. Tente novamente.");
 fecharModal();
 resetGame();
 });
}
function fecharModalSemSalvar() {
 fecharModal();
 resetGame();
}
function fecharModal() {
 document.getElementById("modalNome").style.display = "none";
 document.getElementById("nomeJogador").value = "";
}
function carregarRanking() {
 fetch(API_URL + "ranking.php?limite=10")
 .then(response => response.json())
 .then(data => {
 const listaDiv = document.getElementById("listaRanking");
 const statsDiv = document.getElementById("estatisticas");

 if (data.success && data.ranking.length > 0) {
 let html = '<ul class="ranking-lista">';
 data.ranking.forEach((item, index) => {
 const medalha = index === 0 ? "  " : index === 1 ? "  " : index === 2 ? "  " :
`${index+1}º `;
 html += `
 <li>
 <span>${medalha} ${escapeHtml(item.nome_jogador)}</span>
 <span style="color: #ffd700;">${item.pontuacao} pts</span>
 </li>
 <li style="font-size: 10px; color: #666; padding-top: 0;">
 <span>  ${item.data_formatada}</span>
 </li>
 `;
 });
 html += '</ul>';
 listaDiv.innerHTML = html;

 // Exibe estatísticas
 if (data.estatisticas) {
 statsDiv.innerHTML = `
   Total de partidas: ${data.estatisticas.total_partidas}<br>
   Recorde geral: <span class="recorde">${data.estatisticas.recorde_geral}
pts</span><br>
   Média: ${data.estatisticas.media_pontos} pts<br>
   ${data.estatisticas.dias_atividade} dias de jogo
 `;
 }
 } else {
 listaDiv.innerHTML = '<p style="text-align:center; color:#666;">Nenhuma pontuação registrada ainda.<br>Seja o primeiro!</p>';
 statsDiv.innerHTML = '';
 }
 })
 .catch(error => {
 console.error("Erro ao carregar ranking:", error);
 document.getElementById("listaRanking").innerHTML = '<p style="color:red;">Erro ao carregar ranking</p>';
 });
}
// Função auxiliar para evitar XSS
function escapeHtml(text) {
 const div = document.createElement('div');
 div.textContent = text;
 return div.innerHTML;
}
// Controle por teclado
window.addEventListener("keydown", e => {
 if (!jogoAtivo) return;

 if (e.key === "ArrowUp" && velocityY !== 1) { velocityX = 0; velocityY = -1; }
 if (e.key === "ArrowDown" && velocityY !== -1) { velocityX = 0; velocityY = 1; }
 if (e.key === "ArrowLeft" && velocityX !== 1) { velocityX = -1; velocityY = 0; }
 if (e.key === "ArrowRight" && velocityX !== -1) { velocityX = 1; velocityY = 0; }
});
// Inicia o jogo
generateFood();
gameInterval = setInterval(gameLoop, 100);
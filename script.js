// Função chamada pelo botão
function clicou() {
  alert("🔥 Você clicou! Site funcionando 100%.");
}

// Animação simples ao carregar a página
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 1s";
  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

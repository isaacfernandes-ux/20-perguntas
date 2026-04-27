function abrirModal() {
    document.getElementById("modal").style.display = "flex";
  }
  
  function fecharModal() {
    document.getElementById("modal").style.display = "none";
  }
  // ===== MODAL =====
function abrirModal() {
    document.getElementById("modal").style.display = "flex";
  }
  
  function fecharModal() {
    document.getElementById("modal").style.display = "none";
  }
  
  // ===== BOTÃO VERDE =====
  document.querySelector(".btn").addEventListener("click", function () {
    alert("Você clicou no botão verde!");
  });
  
  // ===== BOTÃO HOVER =====
  document.querySelector(".hover-btn").addEventListener("click", function () {
    alert("Botão com efeito hover clicado!");
  });
  
  // ===== BOTÃO INTERATIVO =====
  document.querySelector(".interativo").addEventListener("click", function () {
    alert("Botão interativo ativado!");
  });
  
  // ===== FORMULÁRIO =====
  document.querySelector(".form").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const inputs = document.querySelectorAll(".form input");
    let nome = inputs[0].value;
    let email = inputs[1].value;
    let senha = inputs[2].value;
  
    if (nome === "" || email === "" || senha === "") {
      alert("Preencha todos os campos!");
    } else {
      alert("Formulário enviado com sucesso!");
    }
  });
  
  // ===== LINK SEGURO =====
  document.querySelector(".link").addEventListener("click", function () {
    alert("Você será redirecionado para um site externo.");
  });
  
  // ===== ANIMAÇÃO (CLIQUE) =====
  document.querySelector(".animacao").addEventListener("click", function () {
    this.style.background = "green";
    alert("Você clicou na caixa animada!");
  });
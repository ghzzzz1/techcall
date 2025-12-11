// ======== SALVAR USUÁRIO (CADASTRO) ========
function salvarUsuario(nome, email, senha, tipo) {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  // Impede duplicação de e-mails
  if (usuarios.some(u => u.email === email)) {
    return false;
  }

  usuarios.push({ nome, email, senha, tipo });
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  return true;
}

// ======== LOGIN ========
function login(email, senha) {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  return usuarios.find(u => u.email === email && u.senha === senha);
}

// ======== VERIFICAR LOGIN NA PÁGINA ========
function verificarLogin(tipoEsperado) {
  const usuario = JSON.parse(localStorage.getItem("logado"));

  if (!usuario) {
    alert("Você precisa estar logado!");
    window.location.href = "index.html";
    return false;
  }

  if (tipoEsperado && usuario.tipo !== tipoEsperado) {
    alert("Acesso negado!");
    window.location.href = "index.html";
    return false;
  }

  return true;
}

// ======== LOGOUT ========
function logout() {
  localStorage.removeItem("logado");
  alert("Você saiu do sistema.");
  window.location.href = "index.html";
}

// ======== FORM DE LOGIN ========
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const usuario = login(email, senha);

    if (!usuario) {
      alert("Credenciais inválidas!");
      return;
    }

    localStorage.setItem("logado", JSON.stringify(usuario));

    // Redireciona com base no tipo
    if (usuario.tipo === "admin") {
      window.location.href = "index1.html";
    } else {
      window.location.href = "hackaton.html";
    }
  });
}

// ======== FORM DE CADASTRO ========
if (document.getElementById("registerForm")) {
  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const tipo = document.getElementById("tipo").value;
    const msg = document.getElementById("msgReg");

    if (!nome || !email || !senha) {
      msg.textContent = "Preencha todos os campos!";
      msg.style.color = "red";
      return;
    }

    const ok = salvarUsuario(nome, email, senha, tipo);

    if (!ok) {
      msg.textContent = "Este e-mail já está cadastrado!";
      msg.style.color = "red";
      return;
    }

    msg.textContent = "Cadastro realizado com sucesso!";
    msg.style.color = "green";
    setTimeout(() => (window.location.href = "index.html"), 1500);
  });
}

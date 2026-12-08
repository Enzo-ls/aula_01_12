const formulario = document.getElementById("form-login");
const campoEmail = document.getElementById("email");
const campoSenha = document.getElementById("senha");
const mensagemErro = document.getElementById("mensagem-erro");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = campoEmail.value.trim();
    const senha = campoSenha.value.trim();

    if (email === "" || senha === "") {
        mensagemErro.textContent = "Por favor, preencha o e-mail e a senha.";
        return;
    }

    mensagemErro.textContent = "";
    window.location.href = "index.html";
});

function validarLogin() {
  const usuario = document.getElementById('usuario').value;
  const senha = document.getElementById('senha').value;

  if (usuario === "Pedro" && senha === "1209") {
    alert("Login realizado com sucesso!");
    return true;
  } else {
    alert("Usuário ou senha incorretos!");
    return false;
  }
}

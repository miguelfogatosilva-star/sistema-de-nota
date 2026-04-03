function calcular() {
  let n1 = document.getElementById("nota1").value;
  let n2 = document.getElementById("nota2").value;
  let resultado = document.getElementById("resultado");

  if (n1 === "" || n2 === "") {
    resultado.innerText = "Preencha todas as notas!";
    resultado.style.color = "red";
    return;
  }

  n1 = Number(n1);
  n2 = Number(n2);

  let media = (n1 + n2) / 2;

  if (media >= 7) {
    resultado.innerText = "Média: " + media.toFixed(1) + " - Aprovado";
    resultado.style.color = "green";
  } else if (media >= 5) {
    resultado.innerText = "Média: " + media.toFixed(1) + " - Recuperação";
    resultado.style.color = "orange";
  } else {
    resultado.innerText = "Média: " + media.toFixed(1) + " - Reprovado";
    resultado.style.color = "red";
  }
}
function calcular() {
  let nivel = Number(document.getElementById("nivel").value);
  let horas = Number(document.getElementById("horas").value);

  let valorHora = 0;

  if (nivel === 1) {
    valorHora = 12;
  } 
  else if (nivel === 2) {
    valorHora = 17;
  } 
  else if (nivel === 3) {
    valorHora = 25;
  }

  let salario = valorHora * horas * 4.5;

  document.getElementById("resultado").innerHTML =
    " Salário mensal: R$ " + salario.toFixed(2);
}
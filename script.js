const botonCalcular = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

botonCalcular.addEventListener("click", function() {
  const corriente = Number(document.getElementById("corriente").value);
  const resistencia = Number(document.getElementById("resistencia").value);

  if (corriente <= 0 || resistencia <= 0) {
    resultado.textContent = "Ingresá valores mayores que cero.";
  } else {
    const voltaje = corriente * resistencia;

    resultado.textContent = `El voltaje es ${voltaje} V`;
  }
});
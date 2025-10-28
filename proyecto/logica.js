
const form = document.querySelector("form");
const tbody = document.querySelector("tbody");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const habito = document.getElementById("habito").value;
  const frecuencia = document.getElementById("frecuencia").value;

  const habitos = JSON.parse(localStorage.getItem("habitos")) || [];
  habitos.push({ habito, frecuencia, estado: "⏳" });
  localStorage.setItem("habitos", JSON.stringify(habitos));

  mostrarHabitos();
  form.reset();
});

function mostrarHabitos() {
  const habitos = JSON.parse(localStorage.getItem("habitos")) || [];
  tbody.innerHTML = "";
  habitos.forEach((h, i) => {
    const fila = `
      <tr>
        <td>${h.habito}</td>
        <td>${h.frecuencia}</td>
        <td>${h.estado}</td>
        <td><button onclick="completar(${i})">✔</button></td>
      </tr>`;
    tbody.innerHTML += fila;
  });
  actualizarProgreso();
}

function completar(index) {
  const habitos = JSON.parse(localStorage.getItem("habitos")) || [];
  habitos[index].estado = "✅";
  localStorage.setItem("habitos", JSON.stringify(habitos));
  mostrarHabitos();
}

function actualizarProgreso() {
  const habitos = JSON.parse(localStorage.getItem("habitos")) || [];
  const total = habitos.length;
  const cumplidos = habitos.filter(h => h.estado === "✅").length;
  const porcentaje = total ? (cumplidos / total) * 100 : 0;
  document.getElementById("barra").style.width = porcentaje + "%";
  document.getElementById("porcentaje").textContent = porcentaje.toFixed(0) + "%";
}

document.addEventListener("DOMContentLoaded", mostrarHabitos);
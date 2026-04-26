document.getElementById("agregar").addEventListener("click", function() {
    let nombre = document.getElementById("nombre").value;
    let nota = document.getElementById("nota").value;
    
// Validacion
    if (nombre === "" || nota === "") {
        alert("debe completar todos los campos");
        return;
    }
// validacion de tipo numerico
    if (isNaN(nota)) {
        alert("La nota debe ser un número");
        return;
    }
// convertir a numero
      nota = parseFloat(nota);

// validacion de rango de nota
    if (nota < 1 || nota > 7) {
        alert("La nota debe estar entre 1 y 7");
        return;
    }

let fila= document.createElement("tr");

let c1 = document.createElement("td");
c1.textContent = nombre;

let c2 = document.createElement("td");
c2.textContent = nota;

let c3 = document.createElement("td");

//  Logica de nota
if(nota >= 4.0){
    c3.textContent = "aprobado";
    c3.style.color = "green";

} else {
    c3.textContent = "reprobado";
    c3.style.color = "red";
}

fila.appendChild(c1);
fila.appendChild(c2);
fila.appendChild(c3);

document.getElementById("tabla").appendChild(fila);

document.getElementById("nombre").value = "";
document.getElementById("nota").value = "";

});
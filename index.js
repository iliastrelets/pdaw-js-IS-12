const inputLitre = document.getElementById("litre");
const inputKm = document.getElementById("km");
const button = document.querySelector("button");
const result = document.getElementById("result");

button.addEventListener("click", function() {
    const litre = parseFloat(inputLitre.value);
    const km = parseFloat(inputKm.value);
    
    if (isNaN(litre) || isNaN(km) || litre <= 0 || km <= 0) {
        result.style.color = "red";
        result.textContent = "Introduceti valori valide mai mari ca 0!";
        return;
    }
});
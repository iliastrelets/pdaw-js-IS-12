const card = document.querySelector(".card");
const inputLitre = document.getElementById("litre");
const inputKm = document.getElementById("km");
const button = document.querySelector("button");
const result = document.getElementById("result");

button.addEventListener("click", function() {
    const litre = parseFloat(inputLitre.value);
    const km = parseFloat(inputKm.value);
    const isLitreInvalid = isNaN(litre) || litre <= 0;
    const isKmInvalid = isNaN(km) || km <= 0;

    inputLitre.classList.toggle("input-error", isLitreInvalid);
    inputKm.classList.toggle("input-error", isKmInvalid);
    
    if (isNaN(litre) || isNaN(km) || litre <= 0 || km <= 0) {
        card.classList.add("error-state");
        result.style.color = "red";
        result.textContent = "Introduceti valori valide mai mari ca 0!";
        return;
    }
     
    card.classList.remove("error-state");
    const consumption = (litre / km) * 100;
    result.style.color = "#2b2d42";
    result.textContent = `Consumul mediu este: ${consumption.toFixed(2)} L/100km`;
});
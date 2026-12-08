const inputLitre = document.getElementById("litre");
const inputKm = document.getElementById("km");
const errLitre = document.getElementById("err-litre");
const errKm = document.getElementById("err-km");
const button = document.querySelector("button");
const result = document.getElementById("result");

button.addEventListener("click", function() {
    const litre = parseFloat(inputLitre.value);
    const km = parseFloat(inputKm.value);
    const isLitreInvalid = Number.isNaN(litre) || litre < 1 || litre > 200;
    const isKmInvalid = Number.isNaN(km) || km < 10 || km > 5000;

    if (isLitreInvalid) {
        inputLitre.classList.add("input-error");
        errLitre.textContent = "Între 1 și 200 de litri";
        errLitre.style.display = "block";
    } else {
        inputLitre.classList.remove("input-error");
        errLitre.textContent = "";
        errLitre.style.display = "none";
    }
     if (isKmInvalid) {
        inputKm.classList.add("input-error");
        errKm.textContent = "Între 10 și 5000 km";
        errKm.style.display = "block";
    } else {
        inputKm.classList.remove("input-error");
        errKm.textContent = "";
        errKm.style.display = "none";
    }
    if (isLitreInvalid || isKmInvalid) {
        result.style.display = "none";
        result.textContent = "";
        return;
    }
    
    const consumption = (litre / km) * 100;
    const rounded = consumption.toFixed(1);

    let verdict = "";
    let bgColor = "";

    if (consumption < 6) {
        verdict = "Consum redus";
        bgColor = "#2a9d8f";
    } else if (consumption < 9) {
        verdict = "Consum normal";
        bgColor = "#e9a03b";
    } else {
        verdict = "Consum ridicat: veniți la service";
        bgColor = "#c0392b";
    }

    result.style.backgroundColor = bgColor;
    result.style.display = "block";
    result.textContent = `Consumul: ${rounded} L/100km · ${verdict}`;
});
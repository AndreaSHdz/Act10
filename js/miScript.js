
class Convertidor {
    constructor(cantidad) {
    this.cantidad = cantidad;
    this.tasas = {
    usd: 0.056,
    eur: 0.052,
    gbp: 0.045,
    jpy: 8.20
        };
    }

    convertir(moneda) {
        return this.cantidad * this.tasas[moneda];
    }
}

document.getElementById("btnConvertir").addEventListener("click", function() {
    let cantidad = parseFloat(document.getElementById("cantidad").value);
    let moneda = document.getElementById("moneda").value;
    let resultado = document.getElementById("resultado");

    if (isNaN(cantidad) || cantidad <= 0) {
        resultado.textContent = "Por favor, ingresa una cantidad válida.";
        return;
    }

    let conv = new Convertidor(cantidad);
    let total = conv.convertir(moneda).toFixed(2);

    let simbolo = "";
    if (moneda === "usd") simbolo = "🇺🇸 Dolares";
    else if (moneda === "eur") simbolo = "🇪🇺 Euros";
    else if (moneda === "gbp") simbolo = "🇬🇧 Libras";
    else if (moneda === "jpy") simbolo = "🇯🇵 Yenes";

    resultado.textContent = `${cantidad} MXN = ${total} ${simbolo}`;
});
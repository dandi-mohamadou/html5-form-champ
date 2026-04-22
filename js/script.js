function calculTaxe()
{
let prix = document.getElementById("prix").value;
let taxe = prix * 0.17;

document.getElementById("taxe").innerHTML =
"Taxe à retenir : " + taxe + " FCFA";
}

function dateDuJour()
{
let aujourdHui = new Date();

document.getElementById("date").innerHTML =
"Date du jour : " + aujourdHui.toLocaleDateString();
}

function verifierElement()
{
let tableau = [10, 25, 30, 45, 60, 80];

let nombre = parseInt(
document.getElementById("nombreRecherche").value
);

let existe = tableau.includes(nombre);

document.getElementById("resultat").innerHTML =
"Existe dans le tableau : " + existe;
}

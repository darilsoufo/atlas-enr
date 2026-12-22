console.log("Atlas ENR démarré !");

const projet = {
    nom: "Parc du moulin",
    filiere: "Photovoltaïque au sol",
    puissanceMw: 120,
    statut: "Autorisé",
    commune: "Exemple-sur-Loire",
    departement: "Loire",
    surfaceHa: 140,
};

function calculerDensite(puissanceMw, surfaceHa) {
    return (puissanceMw / surfaceHa);
}

// Renvoie la classe CSS qui correspond à un statut
function classeDuBadge(statut) {
    if (statut === "En études") {
        return "badge-etudes";
    } else if (statut === "Autorisé") {
        return "badge-autorise";
    } else if (statut === "Construit") {
        return "badge-construit";
    } else if (statut === "Abandonné") {
        return "badge-abandonne";
    } else {
        return "badge-defaut";
    }
}

console.log(projet);
console.log(projet.nom);
console.log("Puissance : " + projet.puissanceMw + " MW");
console.log("Densité : " + calculerDensite(projet.puissanceMw, projet.surfaceHa).toFixed(2) + " MW/ha");

// Remplit la fiche à partir de l'objet projet
document.getElementById("projet-nom").textContent = projet.nom;
document.getElementById("projet-statut").textContent = projet.statut;
document.getElementById("projet-filiere").textContent = projet.filiere;
document.getElementById("projet-puissance").textContent = `${projet.puissanceMw} MW`;
document.getElementById("projet-commune").textContent = projet.commune;

document.getElementById("projet-surface").textContent = `${projet.surfaceHa} ha`;
document.getElementById("projet-densite").textContent = `${calculerDensite(projet.puissanceMw, projet.surfaceHa).toFixed(2)} MW/ha`;

// Applique la bonne couleur au badge
const badge = document.getElementById("projet-statut");
badge.className = "badge " + classeDuBadge(projet.statut);
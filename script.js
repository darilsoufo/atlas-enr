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

console.log(projet);
console.log(projet.nom);
console.log("Puissance : " + projet.puissanceMw + " MW");
console.log("Densité : " + (projet.puissanceMw / projet.surfaceHa).toFixed(2) + " MW/ha");

// Remplit la fiche à partir de l'objet projet
document.getElementById("projet-nom").textContent = projet.nom;
document.getElementById("projet-statut").textContent = projet.statut;
document.getElementById("projet-filiere").textContent = projet.filiere;
document.getElementById("projet-puissance").textContent = `${projet.puissanceMw} MW`;
document.getElementById("projet-commune").textContent = projet.commune;

document.getElementById("projet-surface").textContent = `${projet.surfaceHa} ha`;
document.getElementById("projet-densite").textContent = `${(projet.puissanceMw / projet.surfaceHa).toFixed(2)} MW/ha`;

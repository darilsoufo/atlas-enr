console.log("Atlas ENR démarré !");

const projet = {
    nom: "Parc solaire des Grandes Terres",
    filiere: "Photovoltaïque au sol",
    puissanceMw: 120,
    statut: "Autorisé",
    commune: "Exemple-sur-Loire",
    departement: "Loire",
    surfaceHa: 15,
};

console.log(projet);
console.log(projet.nom);
console.log("Puissance : " + projet.puissanceMw + " MW");
console.log("Densité: " + (projet.puissanceMw / projet.surfaceHa).toFixed(2) + " MW/ha");
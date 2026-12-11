const bouton = document.getElementById("start-button");
const message = document.getElementById("message");
const zoneJeu = document.getElementById("game-area");
const resultat = document.getElementById("result");
const compteur = document.getElementById("round");
const tempsTotalElement = document.getElementById("total-time");
const meilleurTempsElement = document.getElementById("best-time");

// Variables du jeu
let jeuCommence = false;
let tempsDepart;
let delai;
let signalActif = false;
let timer;
let manche = 0;
let tempsTotal = 0;

let meilleurTemps = localStorage.getItem("meilleurTemps")
    ? Number(localStorage.getItem("meilleurTemps"))
    : Infinity;

if (meilleurTemps !== Infinity) {
    meilleurTempsElement.textContent =
        "Meilleur temps : " + meilleurTemps + " ms";
} else {
    meilleurTempsElement.textContent = "Meilleur temps : -- ms";
}
bouton.addEventListener("click", function(event) {

    event.stopPropagation();
    if (manche === 5) {

        manche = 0;
        tempsTotal = 0;

        compteur.textContent = "Manche : 0 / 5";
        resultat.textContent = "Ton temps : -- ms";
        tempsTotalElement.textContent = "Temps total : 0 ms";

        bouton.textContent = "COMMENCER";
    }

    // Éviter de lancer plusieurs parties simultanément
    if (jeuCommence === true) {
        return;
    }

    jeuCommence = true;
    signalActif = false;

    message.textContent = "Attendez le signal vert...";
    zoneJeu.style.backgroundColor = "red";

    bouton.disabled = true;

    // Délai aléatoire entre 2 et 5 secondes
    delai = Math.floor(Math.random() * 3000) + 2000;

    timer = setTimeout(function() {

        zoneJeu.style.backgroundColor = "green";
        message.textContent = "MAINTENANT !";

        tempsDepart = Date.now();
        signalActif = true;

    }, delai);

});

zoneJeu.addEventListener("click", function() {

    if (jeuCommence === false) {
        return;
    }

    if (signalActif === true) {

        let tempsReaction = Date.now() - tempsDepart;

        tempsTotal += tempsReaction;

        if (tempsReaction < meilleurTemps) {

            meilleurTemps = tempsReaction;

            localStorage.setItem("meilleurTemps", meilleurTemps);

        }

        manche++;

        compteur.textContent = "Manche : " + manche + " / 5";

        // Afficher les résultats
        resultat.textContent =
            "Ton temps : " + tempsReaction + " ms";

        tempsTotalElement.textContent =
            "Temps total : " + tempsTotal + " ms";

        meilleurTempsElement.textContent =
            "Meilleur temps : " + meilleurTemps + " ms";

        zoneJeu.style.background = "#292943";

        bouton.disabled = false;

        tempsDepart = undefined;
        signalActif = false;
        jeuCommence = false;

        if (manche === 5) {

            message.textContent =
                "Félicitations ! Tu as terminé les 5 manches.";

            bouton.textContent = "RECOMMENCER";

            resultat.textContent =
                "Dernier temps : " + tempsReaction + " ms";

        } else {

            message.textContent =
                "Ton temps : " + tempsReaction + " ms";

        }

    }

    else {
        clearTimeout(timer);
        message.textContent =
            "Trop tôt ! Attends le signal vert.";
        zoneJeu.style.background = "#292943";
        console.log("La couleur rouge est activée !");
        bouton.disabled = false;
        jeuCommence = false;
        signalActif = false;
        tempsDepart = undefined;
    }
});
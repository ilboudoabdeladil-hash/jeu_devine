function genererNombreMystere() {
    return Math.floor(Math.random() * 10) + 1;
}

// 2. Le joueur propose un nombre
function joueurDevine() {
    const saisie = document.getElementById("inputNombre").value;
    const nombre = parseInt(saisie);
    const mystere = genererNombreMystere();

    const message = document.getElementById("message");

    if (isNaN(nombre) || nombre < 1 || nombre > 10) {
        message.textContent = "Entre un nombre entre 1 et 10 !";
        return;
    }

    if (nombre === mystere) {
        message.textContent = "Bravo ! Tu as trouvé le nombre !";
        botJoue();
    } else {
        message.textContent = `Mauvaise réponse ! Le nombre était ${mystere}.`;
        tirerGage("joueur");
    }
}

// 3. Le bot joue
function botJoue() {
    const message = document.getElementById("message");

    const mystereBot = genererNombreMystere();
    const propositionBot = genererNombreMystere(); // Le bot devine aussi

    if (mystereBot === propositionBot) {
        message.textContent += "\n Le bot a trouvé aussi ! Nouvelle manche.";
    } else {
        message.textContent += `\n Le bot a raté ! Son nombre était ${mystereBot}.`;
        tirerGage("bot");
    }
}
// 4. Gages aléatoires
function tirerGage(pourQui) {
    const gageZone = document.getElementById("gage");
    const gage = gages[Math.floor(Math.random() * gages.length)];
 
    if (pourQui === "joueur") {
        gageZone.textContent = " Gage pour le joueur : " + gage;
    } else {
        gageZone.textContent = " Gage pour le bot : " + gage;
    }
}
 
// 5. Lien entre le bouton et la fonction joueurDevine()
document.getElementById("btnValider")
    .addEventListener("click", joueurDevine);
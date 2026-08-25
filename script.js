// ==========================================
// DONNÉES DU COUPLE
// ==========================================

const couple = {

    femme: {
        nom: "",
        prenom: "",
        surnom: "",
        dateNaissance: "",
        age: "",
        ville: "",
        photo: ""
    },

    homme: {
        nom: "",
        prenom: "",
        surnom: "",
        dateNaissance: "",
        age: "",
        ville: "",
        photo: ""
    },

    histoire: {
        dateRencontre: "",
        lieuRencontre: "",
        datePremierRendezVous: "",
        dateRelation: "",
        message: "",
        souvenir: "",
        chanson: ""
    }

};


// ==========================================
// AFFICHER LE FORMULAIRE DE LA FEMME
// ==========================================

function commencer() {

    const accueil =
        document.getElementById("accueil");

    const formulaireFemme =
        document.getElementById("formulaireFemme");

    if (!accueil || !formulaireFemme) {
        console.error("Éléments du formulaire femme introuvables.");
        return;
    }

    accueil.style.display = "none";

    formulaireFemme.style.display = "flex";

}


// ==========================================
// PHOTO DE LA FEMME
// ==========================================

const photoFemme =
    document.getElementById("photoFemme");

if (photoFemme) {

    photoFemme.addEventListener(
        "change",
        function () {

            const fichier = this.files[0];

            if (!fichier) {
                return;
            }

            const lecteur =
                new FileReader();

            lecteur.onload =
                function (e) {

                    couple.femme.photo =
                        e.target.result;

                    const preview =
                        document.getElementById(
                            "photoFemmePreview"
                        );

                    if (preview) {

                        preview.innerHTML =
                            `<img src="${e.target.result}" alt="Photo de la femme">`;

                    }

                };

            lecteur.readAsDataURL(fichier);

        }
    );

}


// ==========================================
// CALCUL ÂGE FEMME
// ==========================================

const dateFemme =
    document.getElementById(
        "dateNaissanceFemme"
    );

if (dateFemme) {

    dateFemme.addEventListener(
        "change",
        function () {

            const age =
                calculerAge(this.value);

            const affichage =
                document.getElementById(
                    "ageFemme"
                );

            if (affichage) {

                affichage.textContent =
                    age;

            }

        }
    );

}


// ==========================================
// CALCULER UN ÂGE
// ==========================================

function calculerAge(dateNaissance) {

    if (!dateNaissance) {
        return "--";
    }

    const naissance =
        new Date(
            dateNaissance + "T00:00:00"
        );

    const aujourdHui =
        new Date();

    let age =
        aujourdHui.getFullYear()
        -
        naissance.getFullYear();

    const mois =
        aujourdHui.getMonth()
        -
        naissance.getMonth();

    if (
        mois < 0 ||
        (
            mois === 0 &&
            aujourdHui.getDate()
            <
            naissance.getDate()
        )
    ) {

        age--;

    }

    return age;

}


// ==========================================
// VALIDER FEMME
// ==========================================

function validerFemme() {

    const nomElement =
        document.getElementById(
            "nomFemme"
        );

    const prenomElement =
        document.getElementById(
            "prenomFemme"
        );

    const dateElement =
        document.getElementById(
            "dateNaissanceFemme"
        );

    if (
        !nomElement ||
        !prenomElement ||
        !dateElement
    ) {

        alert(
            "Erreur : certains champs de la femme sont introuvables."
        );

        return;

    }

    const nom =
        nomElement.value.trim();

    const prenom =
        prenomElement.value.trim();

    const dateNaissance =
        dateElement.value;


    // ======================================
    // VÉRIFICATION
    // ======================================

    if (
        !nom ||
        !prenom ||
        !dateNaissance
    ) {

        alert(
            "❤️ Merci de remplir le nom, le prénom et la date de naissance."
        );

        return;

    }


    // ======================================
    // ENREGISTRER LES INFORMATIONS
    // ======================================

    couple.femme.nom =
        nom;

    couple.femme.prenom =
        prenom;

    const surnomElement =
        document.getElementById(
            "surnomFemme"
        );

    if (surnomElement) {

        couple.femme.surnom =
            surnomElement.value.trim();

    }

    couple.femme.dateNaissance =
        dateNaissance;

    couple.femme.age =
        calculerAge(
            dateNaissance
        );

    const villeElement =
        document.getElementById(
            "villeFemme"
        );

    if (villeElement) {

        couple.femme.ville =
            villeElement.value.trim();

    }


    // ======================================
    // PASSER À L'HOMME
    // ======================================

    const formulaireFemme =
        document.getElementById(
            "formulaireFemme"
        );

    const formulaireHomme =
        document.getElementById(
            "formulaireHomme"
        );

    if (formulaireFemme) {

        formulaireFemme.style.display =
            "none";

    }

    if (formulaireHomme) {

        formulaireHomme.style.display =
            "flex";

    }

}


// ==========================================
// PHOTO DE L'HOMME
// ==========================================

const photoHomme =
    document.getElementById(
        "photoHomme"
    );

if (photoHomme) {

    photoHomme.addEventListener(
        "change",
        function () {

            const fichier =
                this.files[0];

            if (!fichier) {
                return;
            }

            const lecteur =
                new FileReader();

            lecteur.onload =
                function (e) {

                    couple.homme.photo =
                        e.target.result;

                    const preview =
                        document.getElementById(
                            "photoHommePreview"
                        );

                    if (preview) {

                        preview.innerHTML =
                            `<img src="${e.target.result}" alt="Photo de l'homme">`;

                    }

                };

            lecteur.readAsDataURL(
                fichier
            );

        }
    );

}


// ==========================================
// CALCUL ÂGE HOMME
// ==========================================

const dateHomme =
    document.getElementById(
        "dateNaissanceHomme"
    );

if (dateHomme) {

    dateHomme.addEventListener(
        "change",
        function () {

            const age =
                calculerAge(
                    this.value
                );

            const affichage =
                document.getElementById(
                    "ageHomme"
                );

            if (affichage) {

                affichage.textContent =
                    age;

            }

        }
    );

}


// ==========================================
// VALIDER HOMME
// ==========================================

function validerHomme() {

    const nomElement =
        document.getElementById(
            "nomHomme"
        );

    const prenomElement =
        document.getElementById(
            "prenomHomme"
        );

    const dateElement =
        document.getElementById(
            "dateNaissanceHomme"
        );

    if (
        !nomElement ||
        !prenomElement ||
        !dateElement
    ) {

        alert(
            "Erreur : certains champs de l'homme sont introuvables."
        );

        return;

    }

    const nom =
        nomElement.value.trim();

    const prenom =
        prenomElement.value.trim();

    const dateNaissance =
        dateElement.value;


    // ======================================
    // VÉRIFICATION
    // ======================================

    if (
        !nom ||
        !prenom ||
        !dateNaissance
    ) {

        alert(
            "💙 Merci de remplir le nom, le prénom et la date de naissance."
        );

        return;

    }


    // ======================================
    // ENREGISTRER LES INFORMATIONS
    // ======================================

    couple.homme.nom =
        nom;

    couple.homme.prenom =
        prenom;

    const surnomElement =
        document.getElementById(
            "surnomHomme"
        );

    if (surnomElement) {

        couple.homme.surnom =
            surnomElement.value.trim();

    }

    couple.homme.dateNaissance =
        dateNaissance;

    couple.homme.age =
        calculerAge(
            dateNaissance
        );

    const villeElement =
        document.getElementById(
            "villeHomme"
        );

    if (villeElement) {

        couple.homme.ville =
            villeElement.value.trim();

    }


    // ======================================
    // PASSER À NOTRE HISTOIRE
    // ======================================

    const formulaireHomme =
        document.getElementById(
            "formulaireHomme"
        );

    const formulaireHistoire =
        document.getElementById(
            "formulaireHistoire"
        );

    if (formulaireHomme) {

        formulaireHomme.style.display =
            "none";

    }

    if (formulaireHistoire) {

        formulaireHistoire.style.display =
            "flex";

    }

}


// ==========================================
// VALIDER NOTRE HISTOIRE
// ==========================================

function validerHistoire() {

    const dateElement =
        document.getElementById(
            "dateRencontre"
        );

    if (!dateElement) {

        alert(
            "Erreur : le champ date de rencontre est introuvable."
        );

        return;

    }

    const dateRencontre =
        dateElement.value;


    // ======================================
    // VÉRIFICATION
    // ======================================

    if (!dateRencontre) {

        alert(
            "💕 N'oubliez pas d'indiquer votre date de rencontre."
        );

        return;

    }


    // ======================================
    // ENREGISTRER LA DATE
    // ======================================

    couple.histoire.dateRencontre =
        dateRencontre;


    // ======================================
    // LIEU DE RENCONTRE
    // ======================================

    const lieuElement =
        document.getElementById(
            "lieuRencontre"
        );

    if (lieuElement) {

        couple.histoire.lieuRencontre =
            lieuElement.value.trim();

    }


    // ======================================
    // PREMIER RENDEZ-VOUS
    // ======================================

    const premierRendezVousElement =
        document.getElementById(
            "datePremierRendezVous"
        );

    if (premierRendezVousElement) {

        couple.histoire.datePremierRendezVous =
            premierRendezVousElement.value;

    }


    // ======================================
    // DATE DE LA RELATION
    // ======================================

    const relationElement =
        document.getElementById(
            "dateRelation"
        );

    if (relationElement) {

        couple.histoire.dateRelation =
            relationElement.value;

    }


    // ======================================
    // MESSAGE
    // ======================================

    const messageElement =
        document.getElementById(
            "messageCouple"
        );

    if (messageElement) {

        couple.histoire.message =
            messageElement.value.trim();

    }


    // ======================================
    // SOUVENIR
    // ======================================

    const souvenirElement =
        document.getElementById(
            "souvenirCouple"
        );

    if (souvenirElement) {

        couple.histoire.souvenir =
            souvenirElement.value.trim();

    }


    // ======================================
    // CHANSON
    // ======================================

    const chansonElement =
        document.getElementById(
            "chansonCouple"
        );

    if (chansonElement) {

        couple.histoire.chanson =
            chansonElement.value.trim();

    }


    // ======================================
    // AFFICHER LA CARTE
    // ======================================

    afficherCarte();


    // ======================================
    // CACHER LE FORMULAIRE
    // ======================================

    const formulaireHistoire =
        document.getElementById(
            "formulaireHistoire"
        );

    if (formulaireHistoire) {

        formulaireHistoire.style.display =
            "none";

    }


    // ======================================
    // AFFICHER LA CARTE
    // ======================================

    const carte =
        document.getElementById(
            "carteFinale"
        );

    if (carte) {

        carte.style.display =
            "flex";

        carte.scrollIntoView({
            behavior: "smooth"
        });

    }


    // ======================================
    // CONSOLE
    // ======================================

    console.log(
        "❤️ DONNÉES COMPLÈTES DU COUPLE :"
    );

    console.log(couple);

}


// ==========================================
// AFFICHER LA CARTE
// ==========================================

function afficherCarte() {

    // ======================================
    // FEMME
    // ======================================

    const nomCarteFemme =
        document.getElementById(
            "nomCarteFemme"
        );

    if (nomCarteFemme) {

        nomCarteFemme.textContent =
            couple.femme.prenom;

    }


    const ageCarteFemme =
        document.getElementById(
            "ageCarteFemme"
        );

    if (ageCarteFemme) {

        ageCarteFemme.textContent =
            couple.femme.age + " ans";

    }


    const photoCarteFemme =
        document.getElementById(
            "photoCarteFemme"
        );

    if (
        photoCarteFemme &&
        couple.femme.photo
    ) {

        photoCarteFemme.src =
            couple.femme.photo;

    }


    // ======================================
    // HOMME
    // ======================================

    const nomCarteHomme =
        document.getElementById(
            "nomCarteHomme"
        );

    if (nomCarteHomme) {

        nomCarteHomme.textContent =
            couple.homme.prenom;

    }


    const ageCarteHomme =
        document.getElementById(
            "ageCarteHomme"
        );

    if (ageCarteHomme) {

        ageCarteHomme.textContent =
            couple.homme.age + " ans";

    }


    const photoCarteHomme =
        document.getElementById(
            "photoCarteHomme"
        );

    if (
        photoCarteHomme &&
        couple.homme.photo
    ) {

        photoCarteHomme.src =
            couple.homme.photo;

    }


    // ======================================
    // DATE DE RENCONTRE
    // ======================================

    const dateCarte =
        document.getElementById(
            "dateCarte"
        );

    if (dateCarte) {

        dateCarte.textContent =
            formaterDate(
                couple.histoire.dateRencontre
            );

    }


    // ======================================
    // MESSAGE
    // ======================================

    const messageCarte =
        document.getElementById(
            "messageCarte"
        );

    if (messageCarte) {

        if (couple.histoire.message) {

            messageCarte.textContent =
                "« " +
                couple.histoire.message +
                " »";

        } else {

            messageCarte.textContent =
                "Notre histoire est unique. ❤️";

        }

    }


    // ======================================
    // SOUVENIR
    // ======================================

    const souvenirCarte =
        document.getElementById(
            "souvenirCarte"
        );

    if (souvenirCarte) {

        if (couple.histoire.souvenir) {

            souvenirCarte.textContent =
                couple.histoire.souvenir;

        } else {

            souvenirCarte.textContent =
                "Un souvenir précieux...";

        }

    }


    // ======================================
    // CHANSON
    // ======================================

    const chansonCarte =
        document.getElementById(
            "chansonCarte"
        );

    if (chansonCarte) {

        if (couple.histoire.chanson) {

            chansonCarte.textContent =
                couple.histoire.chanson;

        } else {

            chansonCarte.textContent =
                "Notre chanson ❤️";

        }

    }


    // ======================================
    // COMPTEUR
    // ======================================

    mettreAJourCompteur();

}


// ==========================================
// FORMATER UNE DATE
// ==========================================

function formaterDate(date) {

    if (!date) {

        return "--";

    }

    const dateObj =
        new Date(
            date + "T00:00:00"
        );

    if (
        Number.isNaN(
            dateObj.getTime()
        )
    ) {

        return "--";

    }

    return dateObj.toLocaleDateString(
        "fr-FR",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

}


// ==========================================
// COMPTEUR D'AMOUR
// ==========================================

function mettreAJourCompteur() {

    if (
        !couple.histoire.dateRencontre
    ) {

        return;

    }


    const dateDebut =
        new Date(
            couple.histoire.dateRencontre
            + "T00:00:00"
        );

    const maintenant =
        new Date();


    // ======================================
    // DATE FUTURE
    // ======================================

    if (
        Number.isNaN(
            dateDebut.getTime()
        )
    ) {

        return;

    }


    if (
        dateDebut > maintenant
    ) {

        const annees =
            document.getElementById(
                "annees"
            );

        const mois =
            document.getElementById(
                "mois"
            );

        const jours =
            document.getElementById(
                "jours"
            );

        if (annees) annees.textContent = 0;

        if (mois) mois.textContent = 0;

        if (jours) jours.textContent = 0;

        return;

    }


    // ======================================
    // CALCUL
    // ======================================

    let annees =
        maintenant.getFullYear()
        -
        dateDebut.getFullYear();

    let mois =
        maintenant.getMonth()
        -
        dateDebut.getMonth();

    let jours =
        maintenant.getDate()
        -
        dateDebut.getDate();


    // ======================================
    // CORRECTION DES JOURS
    // ======================================

    if (jours < 0) {

        mois--;

        const dernierJour =
            new Date(
                maintenant.getFullYear(),
                maintenant.getMonth(),
                0
            ).getDate();

        jours +=
            dernierJour;

    }


    // ======================================
    // CORRECTION DES MOIS
    // ======================================

    if (mois < 0) {

        annees--;

        mois += 12;

    }


    // ======================================
    // AFFICHAGE
    // ======================================

    const affichageAnnees =
        document.getElementById(
            "annees"
        );

    const affichageMois =
        document.getElementById(
            "mois"
        );

    const affichageJours =
        document.getElementById(
            "jours"
        );

    if (affichageAnnees) {

        affichageAnnees.textContent =
            annees;

    }

    if (affichageMois) {

        affichageMois.textContent =
            mois;

    }

    if (affichageJours) {

        affichageJours.textContent =
            jours;

    }

}


// ==========================================
// ACTUALISER LE COMPTEUR
// ==========================================

setInterval(
    mettreAJourCompteur,
    60 * 60 * 1000
);

// ==========================================
// TÉLÉCHARGER LA CARTE
// ==========================================

function telechargerCarte() {

    const carte = document.querySelector(".carte-couple");

    if (!carte) {
        alert("❌ Impossible de trouver la carte.");
        return;
    }

    // Vérifier que la bibliothèque est disponible
    if (typeof html2canvas === "undefined") {
        alert("❌ Le système de téléchargement n'est pas encore chargé.");
        return;
    }

    html2canvas(carte, {
        scale: 2,
        useCORS: true,
        backgroundColor: null
    }).then(function(canvas) {

        const lien = document.createElement("a");

        lien.download = "notre-carte-de-couple.png";

        lien.href = canvas.toDataURL("image/png");

        lien.click();

    }).catch(function(erreur) {

        console.error(erreur);

        alert("❌ Une erreur est survenue pendant le téléchargement.");

    });

}
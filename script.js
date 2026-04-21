// Base de données de citations
const citations = [
    { texte: "La vie est ce qui arrive pendant que vous êtes occupé à faire d'autres projets.", auteur: "John Lennon" },
    { texte: "Le succès, c'est d'aller d'échec en échec sans perdre son enthousiasme.", auteur: "Winston Churchill" },
    { texte: "Croyez que vous le pouvez, et vous êtes à mi-chemin.", auteur: "Theodore Roosevelt" },
    { texte: "Soyez le changement que vous voulez voir dans le monde.", auteur: "Gandhi" },
    { texte: "Ne regardez pas l'horloge, faites ce qu'elle fait : continuez.", auteur: "Sam Levenson" },
    { texte: "Le plus grand risque est de ne prendre aucun risque.", auteur: "Mark Zuckerberg" },
    { texte: "Votre temps est limité, ne le gâchez pas en menant une existence qui n'est pas la vôtre.", auteur: "Steve Jobs" },
    { texte: "Rien n'est impossible, le mot lui-même dit 'je suis possible'!", auteur: "Audrey Hepburn" },
    { texte: "Faites de votre vie un rêve, et de votre rêve une réalité.", auteur: "Antoine de Saint-Exupéry" },
    { texte: "Le bonheur n'est pas quelque chose de prêt à l'emploi. Il vient de vos propres actions.", auteur: "Dalaï Lama" },
    { texte: "L'échec est le fondement de la réussite.", auteur: "Lao Tseu" },
    { texte: "Chaque jour est une nouvelle opportunité pour changer votre vie.", auteur: "Inconnu" }
];

let compteurCitations = 0;
let dernierIndex = -1;

// Fonction pour obtenir une citation aléatoire différente de la précédente
function getCitationAleatoire() {
    let nouvelIndex;
    do {
        nouvelIndex = Math.floor(Math.random() * citations.length);
    } while (nouvelIndex === dernierIndex && citations.length > 1);
    
    dernierIndex = nouvelIndex;
    return citations[nouvelIndex];
}

// Fonction pour mettre à jour l'affichage
function afficherCitation() {
    const citation = getCitationAleatoire();
    const citationElement = document.getElementById('citation');
    const auteurElement = document.getElementById('auteur');
    
    // Effet de fondu
    citationElement.style.opacity = '0';
    auteurElement.style.opacity = '0';
    
    setTimeout(() => {
        citationElement.textContent = citation.texte;
        auteurElement.textContent = `- ${citation.auteur}`;
        
        citationElement.style.opacity = '1';
        auteurElement.style.opacity = '1';
    }, 200);
    
    // Incrémenter le compteur
    compteurCitations++;
    document.getElementById('compteur').textContent = compteurCitations;
    
    // Animation de la carte
    const card = document.querySelector('.card');
    card.style.animation = 'none';
    setTimeout(() => {
        card.style.animation = 'fadeIn 0.5s ease-in';
    }, 10);
}

// Fonction pour partager la citation
function partagerCitation() {
    const citationTexte = document.getElementById('citation').textContent;
    const auteurTexte = document.getElementById('auteur').textContent;
    const message = `"${citationTexte}" ${auteurTexte}\n\nPartagé depuis le Générateur de Citations Inspirantes!`;
    
    // Vérifier si l'API de partage est disponible
    if (navigator.share) {
        navigator.share({
            title: 'Citation Inspirante',
            text: message,
        }).catch(err => {
            if (err.name !== 'AbortError') {
                fallbackPartage(message);
            }
        });
    } else {
        fallbackPartage(message);
    }
}

// Méthode de secours pour le partage
function fallbackPartage(message) {
    navigator.clipboard.writeText(message).then(() => {
        alert('✨ Citation copiée dans le presse-papier ! ✨');
    }).catch(() => {
        alert('Impossible de partager/copier la citation');
    });
}

// Événements
document.getElementById('nouvelleCitation').addEventListener('click', afficherCitation);
document.getElementById('partager').addEventListener('click', partagerCitation);

// Afficher une citation au chargement
afficherCitation();

// Ajouter un raccourci clavier (touche espace pour nouvelle citation)
document.addEventListener('keypress', (e) => {
    if (e.code === 'Space' && !e.target.matches('button')) {
        e.preventDefault();
        afficherCitation();
    }
});

// Afficher un message de bienvenue
console.log('🎉 Générateur de citations chargé ! Appuyez sur espace pour une nouvelle citation.');
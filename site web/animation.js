// Gestion de la connexion
document.addEventListener('DOMContentLoaded', function() {
    
    // Login - Sauvegarder les infos et aller au profil
    const formLogin = document.querySelector('.form');
    if (formLogin) {
        formLogin.addEventListener('submit', function(e) {
            e.preventDefault();
            const nom = document.querySelector('input[name="nom"]').value;
            const prenom = document.querySelector('input[name="prenom"]').value;
            const email = document.querySelector('input[name="email"]').value;
            localStorage.setItem('utilisateur', nom + '|' + prenom + '|' + email);
            window.location.href = 'profil.html';
        });
    }
    
    // Profil - Afficher les infos
    const spanNom = document.getElementById('nom');
    const spanPrenom = document.getElementById('prenom');
    const spanEmail = document.getElementById('email');
    if (spanNom && spanPrenom && spanEmail) {
        const info = localStorage.getItem('utilisateur');
        if (info) {
            const [nom, prenom, email] = info.split('|');
            spanNom.textContent = nom;
            spanPrenom.textContent = prenom;
            spanEmail.textContent = email;
        } else {
            window.location.href = 'login.html';
        }
    }
    
    // Déconnexion
    const btnDeconnexion = document.getElementById('deconnexion');
    if (btnDeconnexion) {
        btnDeconnexion.addEventListener('click', function() {
            localStorage.removeItem('utilisateur');
            window.location.href = 'login.html';
        });
    }
    
    // Commande - Aller à merci_commande
    const btnPaiement = document.getElementById('paiement');
    if (btnPaiement) {
        btnPaiement.addEventListener('click', function() {
            window.location.href = 'merci_commande.html';
        });
    }
    
    // Revendeur - Aller à merci_revendeur
    const btnRevendeur = document.getElementById('btn-revendeur');
    if (btnRevendeur) {
        btnRevendeur.addEventListener('click', function() {
            window.location.href = 'merci_revendeur.html';
        });
    }
});
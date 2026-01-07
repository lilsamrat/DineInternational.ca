/* ============================================
   Dine International Shipping - JavaScript
   Gestion de la langue, admin et interactions
   ============================================ */

// ============================================
// GESTION DE LA LANGUE
// ============================================

// Texte bilingue pour toutes les pages
const translations = {
    fr: {
        // Navigation
        nav: {
            accueil: "Accueil",
            conakry: "Conakry",
            montreal: "Montréal",
            newyork: "New York",
            apropos: "À propos",
            client: "Connexion",
            login: "Connexion"
        },
        // Page d'accueil
        welcome: {
            title: "Bienvenue chez Dine International Shipping",
            text: "Bienvenue chez Dine International Shipping, votre partenaire de confiance pour le transport sécurisé et rapide de colis entre la Guinée, le Canada et les États-Unis. Nous assurons l'envoi de vos colis personnels, documents et appareils électroniques avec sérieux, transparence et ponctualité."
        },
        // Onglets page d'accueil
        homeTabs: {
            destinations: "Nos destinations",
            about: "À propos"
        },
        // Section destinations
        destinations: {
            title: "Nos destinations",
            intro: "Dine International Shipping assure le transport de colis entre :",
            conclusion: "Nous offrons un service fiable et sécurisé pour tous vos besoins d'expédition internationale."
        },
        // Départ depuis
        departure: {
            fromConakry: "Départ depuis Conakry",
            fromMontreal: "Départ depuis Montréal",
            fromNewYork: "Départ depuis New York"
        },
        // Pages villes
        city: {
            departureDates: "Prochain Départ",
            pricing: "Tarifs de transport",
            normalPackage: "Colis normal",
            electronicDevice: "Appareil électronique",
            documents: "Documents",
            perKg: "par kg",
            perPiece: "par pièce",
            perType: "selon le type de document",
            paymentConditions: "Conditions de paiement",
            paymentText: "Tous les colis doivent être payés avant le départ dans la ville de départ. Moyens de paiement acceptés : cash, Orange Money, virement Interac, virement Gel.",
            contact: "Adresse et contacts",
            address: "Adresse"
        },
        // Page À propos
        about: {
            title: "À propos de Dine International Shipping",
            text: "Dine International Shipping est une agence spécialisée dans le transport international de colis, créée pour faciliter les échanges entre la Guinée, le Canada et les États-Unis avec un service fiable, rapide et sécurisé.",
            whyChooseUs: "Pourquoi nous choisir",
            testimonials: "Témoignages clients",
            whyChooseItems: [
                "Service rapide et fiable entre la Guinée, le Canada et les États-Unis",
                "Transparence totale sur les tarifs et les délais",
                "Sécurité garantie pour tous vos colis et documents",
                "Suivi personnalisé de chaque envoi",
                "Équipe professionnelle et expérimentée",
                "Moyens de paiement flexibles (cash, Orange Money, virements)"
            ],
            testimonial1: "\"Service excellent ! Mes colis sont toujours livrés à temps et en parfait état. Je recommande vivement Dine International Shipping.\"",
            testimonial1Author: "- Client satisfait, Montréal",
            testimonial2: "\"Très professionnel et sérieux. J'ai confiance en cette agence pour tous mes envois vers la Guinée.\"",
            testimonial2Author: "- Client régulier, New York",
            testimonial3: "\"Rapide, sécurisé et transparent. Exactement ce que je cherchais pour envoyer mes documents importants.\"",
            testimonial3Author: "- Client, Conakry"
        },
        // Messages généraux
        messages: {
            noDateAvailable: "Aucune date disponible"
        },
        // Admin
        admin: {
            login: "Connexion Admin",
            username: "Nom d'utilisateur",
            password: "Mot de passe",
            loginBtn: "Se connecter",
            logout: "Déconnexion",
            manageDates: "Gestion des dates de départ",
            managePricing: "Gestion des tarifs et prix",
            manageClients: "Gestion des comptes clients",
            city: "Ville",
            destination: "Destination",
            date: "Date",
            save: "Enregistrer",
            saved: "Modifications enregistrées avec succès !",
            error: "Nom d'utilisateur ou mot de passe incorrect",
            clientsTitle: "Gestion des comptes clients",
            clientName: "Nom",
            clientEmail: "Email",
            clientPhone: "Téléphone",
            clientStatus: "Statut",
            clientDate: "Date d'inscription",
            clientActions: "Actions",
            active: "Actif",
            inactive: "Inactif",
            totalClients: "Total des clients",
            noClients: "Aucun client enregistré",
            activeClients: "Clients actifs",
            inactiveClients: "Clients inactifs",
            activate: "Activer",
            deactivate: "Désactiver",
            viewDetails: "Voir détails",
            clientDetails: "Détails du client",
            clientPassword: "Mot de passe",
            clientPackages: "Colis du client",
            noPackages: "Aucun colis",
            close: "Fermer",
            settings: "Paramètres",
            settingsTitle: "Paramètres administrateur",
            credentialsTitle: "Modifier les identifiants de connexion",
            credentialsDescription: "Changez votre nom d'utilisateur et votre mot de passe administrateur. Ces modifications seront effectives immédiatement.",
            currentPassword: "Mot de passe actuel",
            newUsername: "Nouveau nom d'utilisateur",
            newPassword: "Nouveau mot de passe",
            confirmPassword: "Confirmer le nouveau mot de passe",
            saveCredentials: "Enregistrer les modifications",
            credentialsUpdated: "Identifiants modifiés avec succès ! Vous allez être déconnecté, veuillez vous reconnecter avec vos nouveaux identifiants.",
            wrongCurrentPassword: "Le mot de passe actuel est incorrect",
            passwordsDoNotMatch: "Les mots de passe ne correspondent pas",
            usernameTooShort: "Le nom d'utilisateur doit contenir au moins 3 caractères",
            passwordTooShort: "Le mot de passe doit contenir au moins 6 caractères",
            fillAllFields: "Veuillez remplir tous les champs"
        },
        // Footer
        footer: {
            copyright: "© 2026 Dine International Shipping. Tous droits réservés."
        },
        // Client
        client: {
            loginTitle: "Connexion à votre espace client",
            registerTitle: "Créer un compte",
            email: "Email",
            password: "Mot de passe",
            name: "Nom complet",
            phone: "Téléphone",
            birthdate: "Date de naissance",
            address: "Adresse",
            confirmPassword: "Confirmer le mot de passe",
            login: "Se connecter",
            register: "S'inscrire",
            welcome: "Bienvenue dans votre espace client",
            subtitle: "Gérez et suivez vos colis en temps réel",
            trackPackage: "Suivre un colis",
            trackingNumber: "Numéro de suivi",
            search: "Rechercher",
            myPackages: "Mes colis",
            myInfo: "Mes informations",
            noPackages: "Vous n'avez aucun colis pour le moment.",
            logout: "Déconnexion",
            packageStatus: {
                pending: "En attente",
                booked: "Réservé",
                ready: "Prêt à embarquer",
                boarded: "Embarqué",
                inTransit: "En transit",
                arrived: "Arrivé à destination",
                outForDelivery: "En livraison",
                delivered: "Livré",
                cancelled: "Annulé"
            },
            from: "De",
            to: "Vers",
            weight: "Poids",
            type: "Type",
            status: "Statut",
            trackingNumberLabel: "Numéro de suivi",
            date: "Date",
            history: "Historique",
            enterTrackingNumber: "Veuillez entrer un numéro de suivi",
            noPackageFound: "Aucun colis trouvé avec ce numéro de suivi",
            nameLabel: "Nom:",
            emailLabel: "Email:",
            phoneLabel: "Téléphone:",
            birthdateLabel: "Date de naissance:",
            addressLabel: "Adresse:",
            editInfoSection: "Modifier mes informations",
            showEditInfo: "Modifier mes informations",
            accountSettings: "Gérer mon compte",
            showAccountSettings: "Gérer mon compte",
            tabInfo: "Mes informations",
            tabPassword: "Mot de passe",
            cancelSettings: "Annuler",
            nonEditableInfo: "Informations non modifiables",
            nameReadonly: "Nom complet:",
            birthdateReadonly: "Date de naissance:",
            editEmail: "Email",
            editPhone: "Téléphone",
            editAddress: "Adresse",
            saveInfo: "Enregistrer",
            cancelEdit: "Annuler",
            infoUpdatedSuccess: "Vos informations ont été mises à jour avec succès !",
            invalidEmail: "Email invalide",
            emailAlreadyExists: "Cet email est déjà utilisé par un autre compte",
            noAddress: "Non renseignée",
            noBirthdate: "Non renseignée",
            notProvided: "Non fourni",
            phoneRequired: "Veuillez entrer un numéro de téléphone",
            packageCreated: "Colis créé",
            forgotPassword: "Mot de passe oublié ?",
            resetPassword: "Réinitialiser le mot de passe",
            sendResetLink: "Envoyer le mot de passe temporaire",
            backToLogin: "Retour à la connexion",
            resetPasswordTitle: "Réinitialisation du mot de passe",
            resetPasswordInstructions: "Entrez votre email et nous vous enverrons un nouveau mot de passe temporaire.",
            resetPasswordSent: "Un nouveau mot de passe temporaire a été envoyé à votre email",
            resetLinkSent: "Un lien de réinitialisation a été envoyé à votre email",
            changePasswordTitle: "Changement de mot de passe obligatoire",
            changePasswordInstructions: "Vous devez changer votre mot de passe temporaire avant de continuer.",
            newPassword: "Nouveau mot de passe",
            confirmNewPassword: "Confirmer le nouveau mot de passe",
            changePassword: "Changer le mot de passe",
            passwordChanged: "Mot de passe changé avec succès ! Redirection...",
            passwordTooShort: "Le mot de passe doit contenir au moins 6 caractères",
            changePasswordSection: "Changer mon mot de passe",
            showChangePassword: "Modifier le mot de passe",
            currentPassword: "Mot de passe actuel",
            newPassword: "Nouveau mot de passe",
            confirmNewPassword: "Confirmer le nouveau mot de passe",
            save: "Enregistrer",
            cancel: "Annuler",
            passwordChangedSuccess: "Votre mot de passe a été changé avec succès !",
            wrongCurrentPassword: "Le mot de passe actuel est incorrect",
            fillAllFields: "Veuillez remplir tous les champs",
            sessionExpired: "Session expirée. Veuillez vous reconnecter.",
            clientNotFound: "Client non trouvé. Veuillez vous reconnecter.",
            passwordMustBeDifferent: "Le nouveau mot de passe doit être différent de l'ancien",
            invalidEmail: "Email invalide",
            emailNotFound: "Aucun compte trouvé avec cet email",
            incorrectCredentials: "Email ou mot de passe incorrect",
            accountInactive: "Votre compte a été désactivé. Veuillez contacter l'administrateur.",
            emailAlreadyUsed: "Cet email est déjà utilisé",
            passwordsDoNotMatch: "Les mots de passe ne correspondent pas",
            accountCreatedSuccess: "Compte créé avec succès ! Redirection...",
            welcomeEmailSent: "Email de bienvenue envoyé",
            welcomeSMSSent: "SMS de bienvenue envoyé"
        }
    },
    en: {
        // Navigation
        nav: {
            accueil: "Home",
            conakry: "Conakry",
            montreal: "Montreal",
            newyork: "New York",
            apropos: "About",
            client: "Login",
            login: "Login"
        },
        // Page d'accueil
        welcome: {
            title: "Welcome to Dine International Shipping",
            text: "Welcome to Dine International Shipping, your trusted partner for secure and reliable parcel delivery between Guinea, Canada, and the United States. We handle personal packages, documents, and electronic devices with professionalism and care."
        },
        // Onglets page d'accueil
        homeTabs: {
            destinations: "Our destinations",
            about: "About"
        },
        // Section destinations
        destinations: {
            title: "Our destinations",
            intro: "Dine International Shipping provides parcel shipping between:",
            conclusion: "We offer reliable and secure service for all your international shipping needs."
        },
        // Départ depuis
        departure: {
            fromConakry: "Departure from Conakry",
            fromMontreal: "Departure from Montreal",
            fromNewYork: "Departure from New York"
        },
        // Pages villes
        city: {
            departureDates: "Next Departure",
            pricing: "Shipping Rates",
            normalPackage: "Normal Package",
            electronicDevice: "Electronic Device",
            documents: "Documents",
            perKg: "per kg",
            perPiece: "per piece",
            perType: "according to document type",
            paymentConditions: "Payment Conditions",
            paymentText: "All parcels must be paid before departure in the departure city. Accepted payment methods: cash, Orange Money, Interac transfer, Gel transfer.",
            contact: "Address and Contacts",
            address: "Address"
        },
        // Page À propos
        about: {
            title: "About Dine International Shipping",
            text: "Dine International Shipping is an international shipping agency created to simplify parcel delivery between Guinea, Canada, and the United States by offering reliable, fast, and secure services.",
            whyChooseUs: "Why Choose Us",
            testimonials: "Client Testimonials",
            whyChooseItems: [
                "Fast and reliable service between Guinea, Canada, and the United States",
                "Complete transparency on rates and delivery times",
                "Guaranteed security for all your packages and documents",
                "Personalized tracking for each shipment",
                "Professional and experienced team",
                "Flexible payment methods (cash, Orange Money, transfers)"
            ],
            testimonial1: "\"Excellent service! My packages are always delivered on time and in perfect condition. I highly recommend Dine International Shipping.\"",
            testimonial1Author: "- Satisfied Client, Montreal",
            testimonial2: "\"Very professional and serious. I trust this agency for all my shipments to Guinea.\"",
            testimonial2Author: "- Regular Client, New York",
            testimonial3: "\"Fast, secure and transparent. Exactly what I was looking for to send my important documents.\"",
            testimonial3Author: "- Client, Conakry"
        },
        // Messages généraux
        messages: {
            noDateAvailable: "No date available"
        },
        // Admin
        admin: {
            login: "Admin Login",
            username: "Username",
            password: "Password",
            loginBtn: "Login",
            logout: "Logout",
            manageDates: "Manage Departure Dates",
            managePricing: "Manage Pricing and Rates",
            manageClients: "Manage Client Accounts",
            city: "City",
            destination: "Destination",
            date: "Date",
            save: "Save",
            saved: "Changes saved successfully!",
            error: "Incorrect username or password",
            clientsTitle: "Client Accounts Management",
            clientName: "Name",
            clientEmail: "Email",
            clientPhone: "Phone",
            clientStatus: "Status",
            clientDate: "Registration Date",
            clientActions: "Actions",
            active: "Active",
            inactive: "Inactive",
            totalClients: "Total Clients",
            noClients: "No clients registered",
            activeClients: "Active Clients",
            inactiveClients: "Inactive Clients",
            activate: "Activate",
            deactivate: "Deactivate",
            viewDetails: "View details",
            clientDetails: "Client details",
            clientPassword: "Password",
            clientPackages: "Client packages",
            noPackages: "No packages",
            close: "Close",
            settings: "Settings",
            settingsTitle: "Administrator settings",
            credentialsTitle: "Change login credentials",
            credentialsDescription: "Change your administrator username and password. These changes will take effect immediately.",
            currentPassword: "Current password",
            newUsername: "New username",
            newPassword: "New password",
            confirmPassword: "Confirm new password",
            saveCredentials: "Save changes",
            credentialsUpdated: "Credentials updated successfully! You will be logged out, please log in again with your new credentials.",
            wrongCurrentPassword: "Current password is incorrect",
            passwordsDoNotMatch: "Passwords do not match",
            usernameTooShort: "Username must be at least 3 characters",
            passwordTooShort: "Password must be at least 6 characters",
            fillAllFields: "Please fill in all fields"
        },
        // Footer
        footer: {
            copyright: "© 2026 Dine International Shipping. All rights reserved."
        },
        // Client
        client: {
            loginTitle: "Login to your client space",
            registerTitle: "Create an account",
            email: "Email",
            password: "Password",
            name: "Full name",
            phone: "Phone",
            birthdate: "Date of birth",
            address: "Address",
            confirmPassword: "Confirm password",
            login: "Login",
            register: "Register",
            welcome: "Welcome to your client space",
            subtitle: "Manage and track your packages in real time",
            trackPackage: "Track a package",
            trackingNumber: "Tracking number",
            search: "Search",
            myPackages: "My packages",
            myInfo: "My information",
            noPackages: "You have no packages at the moment.",
            logout: "Logout",
            packageStatus: {
                pending: "Pending",
                booked: "Booked",
                ready: "Ready to board",
                boarded: "Boarded",
                inTransit: "In transit",
                arrived: "Arrived at destination",
                outForDelivery: "Out for delivery",
                delivered: "Delivered",
                cancelled: "Cancelled"
            },
            from: "From",
            to: "To",
            weight: "Weight",
            type: "Type",
            status: "Status",
            trackingNumberLabel: "Tracking number",
            date: "Date",
            history: "History",
            enterTrackingNumber: "Please enter a tracking number",
            noPackageFound: "No package found with this tracking number",
            nameLabel: "Name:",
            emailLabel: "Email:",
            phoneLabel: "Phone:",
            birthdateLabel: "Date of birth:",
            addressLabel: "Address:",
            editInfoSection: "Edit my information",
            showEditInfo: "Edit my information",
            accountSettings: "Manage my account",
            showAccountSettings: "Manage my account",
            tabInfo: "My information",
            tabPassword: "Password",
            cancelSettings: "Cancel",
            nonEditableInfo: "Non-editable information",
            nameReadonly: "Full name:",
            birthdateReadonly: "Date of birth:",
            editEmail: "Email",
            editPhone: "Phone",
            editAddress: "Address",
            saveInfo: "Save",
            cancelEdit: "Cancel",
            infoUpdatedSuccess: "Your information has been updated successfully!",
            invalidEmail: "Invalid email",
            emailAlreadyExists: "This email is already used by another account",
            noAddress: "Not provided",
            noBirthdate: "Not provided",
            notProvided: "Not provided",
            phoneRequired: "Please enter a phone number",
            packageCreated: "Package created",
            forgotPassword: "Forgot password?",
            resetPassword: "Reset password",
            sendResetLink: "Send temporary password",
            backToLogin: "Back to login",
            resetPasswordTitle: "Password reset",
            resetPasswordInstructions: "Enter your email and we'll send you a new temporary password.",
            resetPasswordSent: "A new temporary password has been sent to your email",
            resetLinkSent: "A reset link has been sent to your email",
            changePasswordTitle: "Mandatory password change",
            changePasswordInstructions: "You must change your temporary password before continuing.",
            newPassword: "New password",
            confirmNewPassword: "Confirm new password",
            changePassword: "Change password",
            passwordChanged: "Password changed successfully! Redirecting...",
            passwordTooShort: "Password must be at least 6 characters long",
            changePasswordSection: "Change my password",
            showChangePassword: "Change password",
            currentPassword: "Current password",
            newPassword: "New password",
            confirmNewPassword: "Confirm new password",
            save: "Save",
            cancel: "Cancel",
            passwordChangedSuccess: "Your password has been changed successfully!",
            wrongCurrentPassword: "Current password is incorrect",
            fillAllFields: "Please fill in all fields",
            sessionExpired: "Session expired. Please log in again.",
            clientNotFound: "Client not found. Please log in again.",
            passwordMustBeDifferent: "The new password must be different from the old one",
            invalidEmail: "Invalid email",
            emailNotFound: "No account found with this email",
            incorrectCredentials: "Incorrect email or password",
            accountInactive: "Your account has been deactivated. Please contact the administrator.",
            emailAlreadyUsed: "This email is already in use",
            passwordsDoNotMatch: "Passwords do not match",
            accountCreatedSuccess: "Account created successfully! Redirecting...",
            welcomeEmailSent: "Welcome email sent",
            welcomeSMSSent: "Welcome SMS sent"
        }
    }
};

// Langue actuelle (par défaut: français)
let currentLang = localStorage.getItem('language') || 'fr';

// ============================================
// GESTION ADMIN
// ============================================

// Obtenir les identifiants admin depuis localStorage ou utiliser les valeurs par défaut
function getAdminCredentials() {
    const saved = localStorage.getItem('adminCredentials');
    if (saved) {
        return JSON.parse(saved);
    }
    // Valeurs par défaut au premier lancement
    const defaultCredentials = {
        username: 'admin',
        password: 'admin123'
    };
    // Sauvegarder les valeurs par défaut
    saveAdminCredentials(defaultCredentials);
    return defaultCredentials;
}

// Sauvegarder les identifiants admin
function saveAdminCredentials(credentials) {
    localStorage.setItem('adminCredentials', JSON.stringify(credentials));
}

// Vérifier si l'utilisateur est connecté
function isAdminLoggedIn() {
    return localStorage.getItem('adminLoggedIn') === 'true';
}

// Connexion admin
function loginAdmin(username, password) {
    const credentials = getAdminCredentials();
    if (username === credentials.username && password === credentials.password) {
        localStorage.setItem('adminLoggedIn', 'true');
        return true;
    }
    return false;
}

// Déconnexion admin
function logoutAdmin() {
    localStorage.removeItem('adminLoggedIn');
    window.location.href = 'admin.html';
}

// Charger les dates depuis le localStorage
function loadDepartureDates() {
    const dates = localStorage.getItem('departureDates');
    if (dates) {
        return JSON.parse(dates);
    }
    // Dates par défaut
    return {
        'conakry-montreal': '#',
        'conakry-newyork': '#',
        'montreal-conakry': '#',
        'newyork-conakry': '#'
    };
}

// Sauvegarder les dates dans le localStorage
function saveDepartureDates(dates) {
    localStorage.setItem('departureDates', JSON.stringify(dates));
}

// ============================================
// FONCTIONS DE LANGUE
// ============================================

// Fonction pour changer la langue
function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    updatePageContent();
    updateLanguageSelect();
}

// Fonction pour mettre à jour le select de langue
function updateLanguageSelect() {
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.value = currentLang;
    }
}

// Fonction pour mettre à jour le contenu de la page
function updatePageContent() {
    const lang = translations[currentLang];
    const pageName = document.body.getAttribute('data-page');
    
    // Mise à jour de la navigation
    updateNavigation(lang);
    
    // Mettre à jour la visibilité des liens de navigation (sans le lien À propos)
    updateNavVisibility();
    
    // Mise à jour selon la page
    if (pageName === 'accueil') {
        updateHomePage(lang);
        initHomeTabs();
    } else if (pageName === 'conakry' || pageName === 'montreal' || pageName === 'newyork') {
        updateCityPage(lang);
    } else if (pageName === 'apropos') {
        updateAboutPage(lang);
    } else if (pageName === 'admin' || pageName === 'admin-dashboard') {
        updateAdminPage(lang);
    } else if (pageName === 'client-login') {
        updateClientLoginPage(lang);
    } else if (pageName === 'client-dashboard') {
        updateClientDashboardPage(lang);
        loadClientPackages();
        loadClientInfo();
    } else if (pageName === 'change-password') {
        updateChangePasswordPage(lang);
    }
    
    // Mise à jour du footer
    updateFooter(lang);
}

// Mise à jour de la navigation
function updateNavigation(lang) {
    const navLinks = {
        'nav-accueil': lang.nav.accueil,
        'nav-client': lang.nav.client || 'Mon Espace'
    };
    
    for (const [id, text] of Object.entries(navLinks)) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = text;
        }
    }
    
    // Mettre à jour le texte du lien de connexion
    const navLogin = document.getElementById('nav-login');
    if (navLogin && lang.nav.login) {
        navLogin.textContent = lang.nav.login;
    }
}

// Mettre à jour la visibilité des liens de navigation selon l'état de connexion
function updateNavVisibility() {
    // La navigation principale ne contient plus que : Accueil, À propos, Connexion/Mon Espace
    // Les liens Conakry, Montréal, New York sont maintenant dans l'espace client (dashboard)
    const currentClientId = localStorage.getItem('currentClientId');
    const pageName = document.body.getAttribute('data-page');
    const navClient = document.getElementById('nav-client');
    const navLogin = document.getElementById('nav-login');
    
    // Sur les pages protégées (conakry, montreal, newyork, client-dashboard)
    // On affiche "Mon Espace" au lieu de "Connexion"
    const protectedPages = ['conakry', 'montreal', 'newyork', 'client-dashboard'];
    
    if (protectedPages.includes(pageName)) {
        // Page protégée : afficher "Mon Espace", masquer "Connexion"
        if (navClient) navClient.style.display = 'block';
        if (navLogin) navLogin.style.display = 'none';
    } else {
        // Page publique : gérer selon l'état de connexion
        if (currentClientId) {
            // Utilisateur connecté : afficher "Mon Espace", masquer "Connexion"
            if (navClient) navClient.style.display = 'block';
            if (navLogin) navLogin.style.display = 'none';
        } else {
            // Utilisateur non connecté : afficher "Connexion", masquer "Mon Espace"
            if (navClient) navClient.style.display = 'none';
            if (navLogin) navLogin.style.display = 'block';
        }
    }
}

// Mise à jour de la page d'accueil
function updateHomePage(lang) {
    const welcomeTitle = document.getElementById('welcome-title');
    const welcomeText = document.getElementById('welcome-text');
    
    if (welcomeTitle) welcomeTitle.textContent = lang.welcome.title;
    if (welcomeText) welcomeText.textContent = lang.welcome.text;
    
    // Mettre à jour les onglets
    const tabDestinationsText = document.getElementById('tab-destinations-text');
    const tabAboutText = document.getElementById('tab-about-text');
    if (tabDestinationsText) tabDestinationsText.textContent = lang.homeTabs.destinations;
    if (tabAboutText) tabAboutText.textContent = lang.homeTabs.about;
    
    // Mettre à jour la section destinations
    const destinationsTitle = document.getElementById('destinations-title');
    const destinationsIntro = document.getElementById('destinations-intro');
    const destinationsConclusion = document.getElementById('destinations-conclusion');
    if (destinationsTitle) destinationsTitle.textContent = lang.destinations.title;
    if (destinationsIntro) destinationsIntro.textContent = lang.destinations.intro;
    if (destinationsConclusion) destinationsConclusion.textContent = lang.destinations.conclusion;
    
    // Mettre à jour la section "À propos" si elle existe sur la page d'accueil
    const aboutTitle = document.getElementById('about-title');
    const aboutText = document.getElementById('about-text');
    const whyChooseTitle = document.getElementById('why-choose-title');
    const testimonialsTitle = document.getElementById('testimonials-title');
    
    if (aboutTitle) aboutTitle.textContent = lang.about.title;
    if (aboutText) aboutText.textContent = lang.about.text;
    if (whyChooseTitle) whyChooseTitle.textContent = lang.about.whyChooseUs;
    if (testimonialsTitle) testimonialsTitle.textContent = lang.about.testimonials;
    
    // Mettre à jour la liste "Pourquoi nous choisir"
    const whyChooseList = document.getElementById('why-choose-list');
    if (whyChooseList && lang.about.whyChooseItems) {
        whyChooseList.innerHTML = '';
        lang.about.whyChooseItems.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            whyChooseList.appendChild(li);
        });
    }
    
    // Mettre à jour les témoignages
    const testimonial1Text = document.getElementById('testimonial-1-text');
    const testimonial1Author = document.getElementById('testimonial-1-author');
    const testimonial2Text = document.getElementById('testimonial-2-text');
    const testimonial2Author = document.getElementById('testimonial-2-author');
    const testimonial3Text = document.getElementById('testimonial-3-text');
    const testimonial3Author = document.getElementById('testimonial-3-author');
    
    if (testimonial1Text) testimonial1Text.textContent = lang.about.testimonial1;
    if (testimonial1Author) testimonial1Author.textContent = lang.about.testimonial1Author;
    if (testimonial2Text) testimonial2Text.textContent = lang.about.testimonial2;
    if (testimonial2Author) testimonial2Author.textContent = lang.about.testimonial2Author;
    if (testimonial3Text) testimonial3Text.textContent = lang.about.testimonial3;
    if (testimonial3Author) testimonial3Author.textContent = lang.about.testimonial3Author;
}

// Mise à jour des pages de ville
function updateCityPage(lang) {
    const elements = {
        'departure-dates-title': lang.city.departureDates,
        'pricing-title': lang.city.pricing,
        'normal-package-label': lang.city.normalPackage,
        'electronic-device-label': lang.city.electronicDevice,
        'documents-label': lang.city.documents,
        'per-kg': lang.city.perKg,
        'per-piece': lang.city.perPiece,
        'per-type': lang.city.perType,
        'payment-title': lang.city.paymentConditions,
        'payment-text': lang.city.paymentText,
        'contact-title': lang.city.contact,
        'address-label': lang.city.address
    };
    
    for (const [id, text] of Object.entries(elements)) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = text;
        }
    }
    
    // Charger et afficher les dates de départ
    loadAndDisplayDates();
}

// Charger et afficher les dates de départ
function loadAndDisplayDates() {
    const dates = loadDepartureDates();
    const pageName = document.body.getAttribute('data-page');
    const lang = translations[currentLang || 'fr'];
    const noDateText = lang.messages ? lang.messages.noDateAvailable : (currentLang === 'fr' ? 'Aucune date disponible' : 'No date available');
    
    if (pageName === 'conakry') {
        const montrealDate = document.getElementById('date-montreal');
        const newyorkDate = document.getElementById('date-newyork');
        if (montrealDate) {
            const dateValue = dates['conakry-montreal'];
            montrealDate.textContent = (dateValue && dateValue !== '#') ? dateValue : noDateText;
        }
        if (newyorkDate) {
            const dateValue = dates['conakry-newyork'];
            newyorkDate.textContent = (dateValue && dateValue !== '#') ? dateValue : noDateText;
        }
    } else if (pageName === 'montreal') {
        const conakryDate = document.getElementById('date-conakry');
        if (conakryDate) {
            const dateValue = dates['montreal-conakry'];
            conakryDate.textContent = (dateValue && dateValue !== '#') ? dateValue : noDateText;
        }
    } else if (pageName === 'newyork') {
        const conakryDate = document.getElementById('date-conakry');
        if (conakryDate) {
            const dateValue = dates['newyork-conakry'];
            conakryDate.textContent = (dateValue && dateValue !== '#') ? dateValue : noDateText;
        }
    }
    
    // Charger et afficher les prix
    loadAndDisplayPrices();
}

// Charger et afficher les prix sur les pages publiques
function loadAndDisplayPrices() {
    const prices = getShippingPrices();
    const pageName = document.body.getAttribute('data-page');
    
    if (pageName === 'conakry') {
        // Prix depuis Conakry vers Montréal
        const normalMtl = prices['conakry-montreal-normal'];
        const docsMtl = prices['conakry-montreal-documents'];
        const normalMtlEl = document.getElementById('price-normal-mtl');
        const docsMtlEl = document.getElementById('price-docs-mtl');
        if (normalMtlEl) normalMtlEl.textContent = (normalMtl && normalMtl !== '#') ? normalMtl + ' GNF' : '#';
        if (docsMtlEl) docsMtlEl.textContent = (docsMtl && docsMtl !== '#') ? docsMtl + ' GNF' : '#';
        
        // Prix depuis Conakry vers New York
        const normalNy = prices['conakry-newyork-normal'];
        const docsNy = prices['conakry-newyork-documents'];
        const normalNyEl = document.getElementById('price-normal-ny');
        const docsNyEl = document.getElementById('price-docs-ny');
        if (normalNyEl) normalNyEl.textContent = (normalNy && normalNy !== '#') ? normalNy + ' GNF' : '#';
        if (docsNyEl) docsNyEl.textContent = (docsNy && docsNy !== '#') ? docsNy + ' GNF' : '#';
    } else if (pageName === 'montreal') {
        const normal = prices['montreal-conakry-normal'];
        const docs = prices['montreal-conakry-documents'];
        const normalEl = document.getElementById('price-normal-conakry');
        const docsEl = document.getElementById('price-docs-conakry');
        if (normalEl) normalEl.textContent = (normal && normal !== '#') ? '$' + normal : '#';
        if (docsEl) docsEl.textContent = (docs && docs !== '#') ? '$' + docs : '#';
    } else if (pageName === 'newyork') {
        const normal = prices['newyork-conakry-normal'];
        const docs = prices['newyork-conakry-documents'];
        const normalEl = document.getElementById('price-normal-conakry');
        const docsEl = document.getElementById('price-docs-conakry');
        if (normalEl) normalEl.textContent = (normal && normal !== '#') ? '$' + normal : '#';
        if (docsEl) docsEl.textContent = (docs && docs !== '#') ? '$' + docs : '#';
    }
}

// Mise à jour de la page À propos
function updateAboutPage(lang) {
    const aboutTitle = document.getElementById('about-title');
    const aboutText = document.getElementById('about-text');
    const whyChooseTitle = document.getElementById('why-choose-title');
    const testimonialsTitle = document.getElementById('testimonials-title');
    
    if (aboutTitle) aboutTitle.textContent = lang.about.title;
    if (aboutText) aboutText.textContent = lang.about.text;
    if (whyChooseTitle) whyChooseTitle.textContent = lang.about.whyChooseUs;
    if (testimonialsTitle) testimonialsTitle.textContent = lang.about.testimonials;
    
    // Mettre à jour la liste "Pourquoi nous choisir"
    const whyChooseList = document.querySelector('.why-choose-us ul');
    if (whyChooseList && lang.about.whyChooseItems) {
        whyChooseList.innerHTML = '';
        lang.about.whyChooseItems.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            whyChooseList.appendChild(li);
        });
    }
    
    // Mettre à jour les témoignages
    const testimonials = document.querySelectorAll('.testimonial');
    if (testimonials.length >= 3 && lang.about.testimonial1) {
        if (testimonials[0]) {
            const text = testimonials[0].querySelector('.testimonial-text');
            const author = testimonials[0].querySelector('.testimonial-author');
            if (text) text.textContent = lang.about.testimonial1;
            if (author) author.textContent = lang.about.testimonial1Author;
        }
        if (testimonials[1]) {
            const text = testimonials[1].querySelector('.testimonial-text');
            const author = testimonials[1].querySelector('.testimonial-author');
            if (text) text.textContent = lang.about.testimonial2;
            if (author) author.textContent = lang.about.testimonial2Author;
        }
        if (testimonials[2]) {
            const text = testimonials[2].querySelector('.testimonial-text');
            const author = testimonials[2].querySelector('.testimonial-author');
            if (text) text.textContent = lang.about.testimonial3;
            if (author) author.textContent = lang.about.testimonial3Author;
        }
    }
}

// Mise à jour de la page admin
function updateAdminPage(lang) {
    const elements = {
        'admin-login-title': lang.admin.login,
        'admin-username-label': lang.admin.username,
        'admin-password-label': lang.admin.password,
        'admin-login-btn': lang.admin.loginBtn,
        'admin-error': lang.admin.error,
        'admin-manage-title': lang.admin.manageDates,
        'admin-city': lang.admin.city,
        'admin-destination': lang.admin.destination,
        'admin-date': lang.admin.date,
        'admin-save-btn': lang.admin.save,
        'admin-logout-btn': lang.admin.logout,
        'admin-pricing-title': lang.admin.managePricing,
        'admin-clients-title': lang.admin.manageClients,
        'admin-client-name': lang.admin.clientName,
        'admin-client-email': lang.admin.clientEmail,
        'admin-client-phone': lang.admin.clientPhone,
        'admin-client-status': lang.admin.clientStatus,
        'admin-client-date': lang.admin.clientDate,
        'admin-client-actions': lang.admin.clientActions,
            'admin-tab-dates-text': lang.admin.manageDates,
            'admin-tab-pricing-text': lang.admin.managePricing,
            'admin-tab-clients-text': lang.admin.manageClients,
            'admin-tab-settings-text': lang.admin.settings || 'Paramètres',
            'admin-settings-title': lang.admin.settingsTitle || 'Paramètres administrateur',
            'admin-credentials-title-text': lang.admin.credentialsTitle || 'Modifier les identifiants de connexion',
            'admin-credentials-description': lang.admin.credentialsDescription || 'Changez votre nom d\'utilisateur et votre mot de passe administrateur. Ces modifications seront effectives immédiatement.',
            'admin-current-password-label': lang.admin.currentPassword || 'Mot de passe actuel',
            'admin-new-username-label': lang.admin.newUsername || 'Nouveau nom d\'utilisateur',
            'admin-new-password-label': lang.admin.newPassword || 'Nouveau mot de passe',
            'admin-confirm-password-label': lang.admin.confirmPassword || 'Confirmer le nouveau mot de passe',
            'save-admin-credentials-btn-text': lang.admin.saveCredentials || 'Enregistrer les modifications'
    };
    
    for (const [id, text] of Object.entries(elements)) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = text;
        }
    }
}

// Mise à jour du footer
function updateFooter(lang) {
    const footerCopyright = document.getElementById('footer-copyright');
    if (footerCopyright) {
        footerCopyright.textContent = lang.footer.copyright;
    }
}

// ============================================
// INITIALISATION
// ============================================

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    
    // Mise à jour du contenu avec la langue sauvegardée
    updatePageContent();
    updateLanguageSelect();
    
    // Ajout de l'événement sur le select de langue
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.addEventListener('change', function() {
            changeLanguage(this.value);
        });
    }
    
    // Gestion de la connexion admin
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        // Vérifier que c'est bien la page admin (pas la page client)
        const pageName = document.body.getAttribute('data-page');
        if (pageName === 'admin') {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const username = document.getElementById('username').value;
                const password = document.getElementById('password').value;
                const errorMsg = document.getElementById('error-message');
                
                // Masquer le message d'erreur au début
                if (errorMsg) {
                    errorMsg.classList.remove('show');
                }
                
                if (loginAdmin(username, password)) {
                    window.location.href = 'admin-dashboard.html';
                } else {
                    if (errorMsg) {
                        errorMsg.classList.add('show');
                    }
                }
            });
        }
    }
    
    // Gestion de la déconnexion
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            logoutAdmin();
        });
    }
    
    // Gestion de l'enregistrement des dates
    const saveDatesBtn = document.getElementById('save-dates-btn');
    if (saveDatesBtn) {
        saveDatesBtn.addEventListener('click', function() {
            saveAdminDates();
        });
    }
    
    // Gestion de l'enregistrement des tarifs
    const savePricesBtn = document.getElementById('save-prices-btn');
    if (savePricesBtn) {
        savePricesBtn.addEventListener('click', function() {
            saveAllPrices();
        });
    }
    
    // Charger les dates dans le tableau admin
    if (document.body.getAttribute('data-page') === 'admin-dashboard') {
        loadAdminDatesTable();
        loadAdminPricingTable();
        loadAdminDevicePricing();
        loadAdminClients();
        
        // Gestion des onglets admin
        initAdminTabs();
        
        // Gestion du formulaire de changement des identifiants admin
        initAdminCredentialsForm();
    }
    
    // Gestion des onglets client login
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const loginContent = document.getElementById('login-content');
    const registerContent = document.getElementById('register-content');
    const forgotPasswordContent = document.getElementById('forgot-password-content');
    
    function showLoginTab() {
        if (loginTab) loginTab.classList.add('active');
        if (registerTab) registerTab.classList.remove('active');
        if (loginContent) loginContent.classList.add('active');
        if (registerContent) registerContent.classList.remove('active');
        if (forgotPasswordContent) forgotPasswordContent.classList.remove('active');
    }
    
    function showRegisterTab() {
        if (registerTab) registerTab.classList.add('active');
        if (loginTab) loginTab.classList.remove('active');
        if (registerContent) registerContent.classList.add('active');
        if (loginContent) loginContent.classList.remove('active');
        if (forgotPasswordContent) forgotPasswordContent.classList.remove('active');
    }
    
    function showForgotPasswordTab() {
        if (forgotPasswordContent) forgotPasswordContent.classList.add('active');
        if (loginContent) loginContent.classList.remove('active');
        if (registerContent) registerContent.classList.remove('active');
        if (loginTab) loginTab.classList.remove('active');
        if (registerTab) registerTab.classList.remove('active');
    }
    
    if (loginTab && registerTab) {
        loginTab.addEventListener('click', showLoginTab);
        registerTab.addEventListener('click', showRegisterTab);
    }
    
    // Gestion du lien mot de passe oublié
    const forgotPasswordLink = document.getElementById('forgot-password-link');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            showForgotPasswordTab();
        });
    }
    
    // Gestion du lien retour à la connexion
    const backToLoginLink = document.getElementById('back-to-login-link');
    if (backToLoginLink) {
        backToLoginLink.addEventListener('click', function(e) {
            e.preventDefault();
            showLoginTab();
        });
    }
    
    // Gestion de la connexion client
    const clientLoginForm = document.getElementById('login-form');
    if (clientLoginForm) {
        clientLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const errorMsg = document.getElementById('login-error-message');
            
            const lang = translations[currentLang].client;
            const result = loginClient(email, password);
            if (result.success) {
                // Vérifier si le client doit changer son mot de passe
                if (result.mustChangePassword) {
                    // Stocker l'info que le client doit changer son mot de passe
                    localStorage.setItem('mustChangePassword', 'true');
                    window.location.href = 'change-password.html';
                } else {
                    localStorage.removeItem('mustChangePassword');
                    window.location.href = 'client-dashboard.html';
                }
            } else {
                if (errorMsg) {
                    if (result.reason === 'inactive') {
                        errorMsg.textContent = lang.accountInactive;
                    } else {
                        errorMsg.textContent = lang.incorrectCredentials;
                    }
                    errorMsg.style.display = 'block';
                }
            }
        });
    }
    
    // Gestion de l'inscription client
    const clientRegisterForm = document.getElementById('register-form');
    if (clientRegisterForm) {
        clientRegisterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const phone = document.getElementById('register-phone').value;
            const birthdate = document.getElementById('register-birthdate').value;
            const address = document.getElementById('register-address').value.trim();
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;
            const errorMsg = document.getElementById('register-error-message');
            const successMsg = document.getElementById('register-success-message');
            
            const lang = translations[currentLang].client;
            
            // Vérifier si l'email existe déjà
            if (getClientByEmail(email)) {
                if (errorMsg) {
                    errorMsg.textContent = lang.emailAlreadyUsed;
                    errorMsg.style.display = 'block';
                    if (successMsg) successMsg.style.display = 'none';
                }
                return;
            }
            
            // Vérifier que les mots de passe correspondent
            if (password !== confirmPassword) {
                if (errorMsg) {
                    errorMsg.textContent = lang.passwordsDoNotMatch;
                    errorMsg.style.display = 'block';
                    if (successMsg) successMsg.style.display = 'none';
                }
                return;
            }
            
            // Créer le client
            const newClient = createClient(name, email, phone, password, birthdate, address);
            
            // Envoyer l'email et SMS de bienvenue (asynchrone)
            sendWelcomeEmail(newClient).then(emailSent => {
                if (emailSent) {
                    console.log('✅ Email de bienvenue envoyé');
                }
            }).catch(err => {
                console.error('Erreur email:', err);
            });
            
            sendWelcomeSMS(newClient).then(smsSent => {
                if (smsSent) {
                    console.log('✅ SMS de bienvenue envoyé');
                }
            }).catch(err => {
                console.error('Erreur SMS:', err);
            });
            
            if (successMsg) {
                successMsg.innerHTML = `
                    <strong>${lang.accountCreatedSuccess}</strong><br>
                    <small style="color: var(--text-light); margin-top: 10px; display: block;">
                        ✓ ${lang.welcomeEmailSent} à ${email}<br>
                        ✓ ${lang.welcomeSMSSent} au ${phone}
                    </small>
                `;
                successMsg.style.display = 'block';
                if (errorMsg) errorMsg.style.display = 'none';
            }
            
            // Se connecter automatiquement et rediriger
            setTimeout(function() {
                localStorage.setItem('currentClientId', newClient.id);
                window.location.href = 'client-dashboard.html';
            }, 2000);
        });
    }
    
    // Gestion de la déconnexion client
    const clientLogoutBtn = document.getElementById('client-logout-btn');
    if (clientLogoutBtn) {
        clientLogoutBtn.addEventListener('click', function() {
            logoutClient();
        });
    }
    
    // Gestion de la recherche de colis par numéro de suivi
    const searchTrackingBtn = document.getElementById('search-tracking-btn');
    if (searchTrackingBtn) {
        searchTrackingBtn.addEventListener('click', function() {
            searchPackageByTracking();
        });
    }
    
    const trackingInput = document.getElementById('tracking-number-input');
    if (trackingInput) {
        trackingInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchPackageByTracking();
            }
        });
    }
    
    // Charger les colis et infos client au chargement du dashboard
    if (document.body.getAttribute('data-page') === 'client-dashboard') {
        loadClientPackages();
        loadClientInfo();
        initAccountSettings();
    }
    
    // Gestion de l'affichage/masquage des mots de passe
    const togglePasswordIcons = document.querySelectorAll('.toggle-password');
    togglePasswordIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const passwordInput = document.getElementById(targetId);
            if (passwordInput) {
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    this.classList.remove('fa-eye');
                    this.classList.add('fa-eye-slash');
                } else {
                    passwordInput.type = 'password';
                    this.classList.remove('fa-eye-slash');
                    this.classList.add('fa-eye');
                }
            }
        });
    });
    
    // Gestion du formulaire de changement de mot de passe obligatoire
    const changePasswordForm = document.getElementById('change-password-form');
    if (changePasswordForm) {
        changePasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const newPassword = document.getElementById('new-password').value;
            const confirmPassword = document.getElementById('confirm-new-password').value;
            const errorMsg = document.getElementById('change-password-error-message');
            const successMsg = document.getElementById('change-password-success-message');
            const lang = translations[currentLang].client;
            
            // Vérifier que le mot de passe fait au moins 6 caractères
            if (newPassword.length < 6) {
                if (errorMsg) {
                    errorMsg.textContent = lang.passwordTooShort;
                    errorMsg.style.display = 'block';
                    if (successMsg) successMsg.style.display = 'none';
                }
                return;
            }
            
            // Vérifier que les mots de passe correspondent
            if (newPassword !== confirmPassword) {
                if (errorMsg) {
                    errorMsg.textContent = lang.passwordsDoNotMatch;
                    errorMsg.style.display = 'block';
                    if (successMsg) successMsg.style.display = 'none';
                }
                return;
            }
            
            // Changer le mot de passe
            const currentClientId = localStorage.getItem('currentClientId');
            if (currentClientId) {
                const clients = getAllClients();
                if (clients[currentClientId]) {
                    clients[currentClientId].password = newPassword;
                    clients[currentClientId].mustChangePassword = false;
                    saveClients(clients);
                    
                    // Afficher message de succès
                    if (successMsg) {
                        successMsg.textContent = lang.passwordChanged;
                        successMsg.style.display = 'block';
                        if (errorMsg) errorMsg.style.display = 'none';
                    }
                    
                    // Retirer le flag et rediriger
                    localStorage.removeItem('mustChangePassword');
                    setTimeout(function() {
                        window.location.href = 'client-dashboard.html';
                    }, 1500);
                }
            }
        });
    }
    
    // Gestion du formulaire mot de passe oublié
    const forgotPasswordForm = document.getElementById('forgot-password-form');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('reset-email').value;
            const errorMsg = document.getElementById('reset-error-message');
            const successMsg = document.getElementById('reset-success-message');
            const lang = translations[currentLang].client;
            
            if (!email) {
                if (errorMsg) {
                    errorMsg.textContent = lang.invalidEmail;
                    errorMsg.style.display = 'block';
                    if (successMsg) successMsg.style.display = 'none';
                }
                return;
            }
            
            // Vérifier si l'email existe
            const client = getClientByEmail(email);
            if (!client) {
                if (errorMsg) {
                    errorMsg.textContent = lang.emailNotFound;
                    errorMsg.style.display = 'block';
                    if (successMsg) successMsg.style.display = 'none';
                }
                return;
            }
            
            // Générer un mot de passe temporaire
            const resetResult = resetClientPassword(email);
            if (resetResult) {
                // Envoyer l'email avec le mot de passe temporaire
                sendPasswordResetEmailAsync(client, resetResult.tempPassword, currentLang).then(emailSent => {
                    if (emailSent) {
                        console.log('✅ Email de réinitialisation envoyé avec succès');
                    } else {
                        console.log('⚠️ Email non envoyé (service non configuré ou erreur)');
                    }
                });
                
                if (successMsg) {
                    // Vérifier si le service email est configuré
                    const emailServiceEnabled = typeof window !== 'undefined' && 
                                               window.EMAIL_SERVICE_CONFIG && 
                                               window.EMAIL_SERVICE_CONFIG.enabled;
                    
                    let devModeMessage = '';
                    if (!emailServiceEnabled) {
                        devModeMessage = `
                            <p style="margin-top: 10px; padding: 10px; background: #fff3cd; border-radius: 4px; color: #856404;">
                                <strong>Mode développement :</strong> Le service email n'est pas configuré. Mot de passe temporaire: 
                                <code style="background: #f0f0f0; padding: 5px 10px; border-radius: 4px; font-weight: bold;">${resetResult.tempPassword}</code>
                            </p>
                        `;
                    }
                    
                    successMsg.innerHTML = `
                        <strong>${lang.resetPasswordSent}</strong><br>
                        <p style="margin-top: 10px;">Un nouveau mot de passe temporaire a été généré et envoyé à votre email <strong>${email}</strong>.</p>
                        <p style="margin-top: 10px; font-size: 0.9em; color: var(--text-light);">
                            ⚠️ Vérifiez votre boîte de réception (et vos spams). Vous devrez changer ce mot de passe lors de votre prochaine connexion.
                        </p>
                        ${devModeMessage}
                    `;
                    successMsg.style.display = 'block';
                    if (errorMsg) errorMsg.style.display = 'none';
                    
                    // Réinitialiser le formulaire après 10 secondes
                    setTimeout(function() {
                        document.getElementById('reset-email').value = '';
                        showLoginTab();
                    }, 10000);
                }
            }
        });
    }
});

// ============================================
// GESTION DES TARIFS ET PRIX ADMIN
// ============================================

// Charger les tarifs dans le tableau admin
function loadAdminPricingTable() {
    const prices = getShippingPrices();
    
    // Charger les prix dans les champs
    const priceInputs = document.querySelectorAll('.price-input');
    priceInputs.forEach(input => {
        const city = input.getAttribute('data-city');
        const dest = input.getAttribute('data-dest');
        const type = input.getAttribute('data-type');
        const key = `${city}-${dest}-${type}`;
        if (prices[key]) {
            input.value = prices[key];
        }
    });
}

// Charger les prix des appareils électroniques
function loadAdminDevicePricing() {
    const devicePrices = getDevicePrices();
    
    const deviceInputs = document.querySelectorAll('.device-price-input');
    deviceInputs.forEach(input => {
        const device = input.getAttribute('data-device');
        if (devicePrices[device]) {
            input.value = devicePrices[device].usd;
        }
    });
}

// Sauvegarder tous les tarifs
function saveAllPrices() {
    const prices = {};
    
    // Récupérer les prix des colis et documents
    const priceInputs = document.querySelectorAll('.price-input');
    priceInputs.forEach(input => {
        const city = input.getAttribute('data-city');
        const dest = input.getAttribute('data-dest');
        const type = input.getAttribute('data-type');
        const key = `${city}-${dest}-${type}`;
        prices[key] = input.value || '#';
    });
    
    saveShippingPrices(prices);
    
    // Récupérer les prix des appareils électroniques
    const devicePrices = getDevicePrices();
    const deviceInputs = document.querySelectorAll('.device-price-input');
    deviceInputs.forEach(input => {
        const device = input.getAttribute('data-device');
        const price = parseFloat(input.value);
        if (!isNaN(price) && price > 0) {
            devicePrices[device].usd = price;
        }
    });
    
    saveDevicePrices(devicePrices);
    
    // Afficher message de succès
    const successMsg = document.getElementById('success-message');
    if (successMsg) {
        successMsg.textContent = 'Tous les tarifs ont été enregistrés avec succès !';
        successMsg.classList.add('show');
        setTimeout(() => {
            successMsg.classList.remove('show');
        }, 3000);
    }
}

// Charger les dates dans le tableau admin
function loadAdminDatesTable() {
    const dates = loadDepartureDates();
    const rows = [
        { id: 'conakry-montreal', city: 'Conakry', dest: 'Montréal' },
        { id: 'conakry-newyork', city: 'Conakry', dest: 'New York' },
        { id: 'montreal-conakry', city: 'Montréal', dest: 'Conakry' },
        { id: 'newyork-conakry', city: 'New York', dest: 'Conakry' }
    ];
    
    const tbody = document.querySelector('#dates-table tbody');
    if (tbody) {
        tbody.innerHTML = '';
        rows.forEach(row => {
            const tr = document.createElement('tr');
            const dateValue = dates[row.id] || '';
            // Convertir la date au format YYYY-MM-DD si c'est une date valide, sinon laisser vide
            let dateInputValue = '';
            if (dateValue && dateValue !== '#') {
                // Essayer de convertir différents formats de date
                const dateObj = parseDate(dateValue);
                if (dateObj) {
                    dateInputValue = formatDateForInput(dateObj);
                }
            }
            
            tr.innerHTML = `
                <td>${row.city}</td>
                <td>${row.dest}</td>
                <td>
                    <input type="date" class="date-input" data-id="${row.id}" value="${dateInputValue}" style="width: 100%; padding: 8px; border: 1px solid var(--border-color); border-radius: 4px;">
                    <small style="display: block; margin-top: 5px; color: var(--text-light);">Format actuel: ${dateValue || 'Non défini'}</small>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }
}

// Fonction pour parser différents formats de date
function parseDate(dateString) {
    if (!dateString || dateString === '#') return null;
    
    // Formats possibles: DD/MM/YYYY, DD-MM-YYYY, YYYY-MM-DD
    const formats = [
        /^(\d{2})\/(\d{2})\/(\d{4})$/,  // DD/MM/YYYY
        /^(\d{2})-(\d{2})-(\d{4})$/,    // DD-MM-YYYY
        /^(\d{4})-(\d{2})-(\d{2})$/     // YYYY-MM-DD
    ];
    
    for (let format of formats) {
        const match = dateString.match(format);
        if (match) {
            if (format === formats[0] || format === formats[1]) {
                // DD/MM/YYYY ou DD-MM-YYYY
                const day = parseInt(match[1], 10);
                const month = parseInt(match[2], 10) - 1;
                const year = parseInt(match[3], 10);
                return new Date(year, month, day);
            } else {
                // YYYY-MM-DD
                const year = parseInt(match[1], 10);
                const month = parseInt(match[2], 10) - 1;
                const day = parseInt(match[3], 10);
                return new Date(year, month, day);
            }
        }
    }
    
    return null;
}

// Fonction pour formater la date pour l'input type="date" (YYYY-MM-DD)
function formatDateForInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Fonction pour formater la date au format DD/MM/YYYY pour l'affichage
function formatDateForDisplay(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

// Sauvegarder les dates depuis le tableau admin
function saveAdminDates() {
    const inputs = document.querySelectorAll('.date-input');
    const dates = {};
    
    inputs.forEach(input => {
        const dateValue = input.value;
        if (dateValue) {
            // Convertir la date du format YYYY-MM-DD au format DD/MM/YYYY pour l'affichage
            const dateObj = new Date(dateValue + 'T00:00:00');
            if (!isNaN(dateObj.getTime())) {
                dates[input.getAttribute('data-id')] = formatDateForDisplay(dateObj);
            } else {
                dates[input.getAttribute('data-id')] = '#';
            }
        } else {
            dates[input.getAttribute('data-id')] = '#';
        }
    });
    
    saveDepartureDates(dates);
    
    // Afficher message de succès
    const successMsg = document.getElementById('success-message');
    if (successMsg) {
        successMsg.classList.add('show');
        setTimeout(() => {
            successMsg.classList.remove('show');
        }, 3000);
    }
    
    // Mettre à jour les pages publiques
    loadAndDisplayDates();
    
    // Recharger le tableau pour mettre à jour les formats d'affichage
    loadAdminDatesTable();
}

// ============================================
// NAVIGATION - GESTION DES ADRESSES
// ============================================

// Adresses des villes (à modifier selon vos besoins)
const addresses = {
    conakry: '#',
    montreal: '6790 Rue d\'Aviala, Montréal, QC H1T 1J4',
    newyork: '#'
};

// Prix des appareils électroniques (en USD) - Chargés depuis localStorage
function getDevicePrices() {
    const saved = localStorage.getItem('devicePrices');
    if (saved) {
        return JSON.parse(saved);
    }
    // Prix par défaut
    return {
        'iphone-15-16-17': { usd: 100, label: 'iPhone 15/16/17' },
        'iphone-other': { usd: 80, label: 'Autre iPhone' },
        'samsung': { usd: 80, label: 'Samsung' },
        'android': { usd: 60, label: 'Android' },
        'windows-pc': { usd: 150, label: 'Ordinateur Windows' },
        'macbook': { usd: 170, label: 'MacBook' }
    };
}

function saveDevicePrices(prices) {
    localStorage.setItem('devicePrices', JSON.stringify(prices));
}

// Prix des colis et documents - Chargés depuis localStorage
function getShippingPrices() {
    const saved = localStorage.getItem('shippingPrices');
    if (saved) {
        return JSON.parse(saved);
    }
    return {};
}

function saveShippingPrices(prices) {
    localStorage.setItem('shippingPrices', JSON.stringify(prices));
}

// Taux de change USD vers GNF (Franc guinéen)
const USD_TO_GNF = 8600;

// Fonction pour afficher/masquer le menu de navigation
function toggleNavigation(event, city) {
    event.preventDefault();
    const dropdown = document.getElementById('nav-dropdown-' + city);
    const allDropdowns = document.querySelectorAll('.navigation-dropdown');
    
    // Fermer tous les autres menus
    allDropdowns.forEach(menu => {
        if (menu !== dropdown) {
            menu.classList.remove('show');
        }
    });
    
    // Toggle le menu actuel
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Fonction pour ouvrir l'application de navigation
function openNavigation(event, app, city) {
    event.preventDefault();
    const address = addresses[city];
    
    if (!address || address === '#') {
        alert('Adresse non disponible');
        return;
    }
    
    // Encoder l'adresse pour l'URL
    const encodedAddress = encodeURIComponent(address);
    
    let url = '';
    
    switch(app) {
        case 'google':
            url = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
            break;
        case 'waze':
            url = `https://waze.com/ul?q=${encodedAddress}`;
            break;
        case 'apple':
            url = `http://maps.apple.com/?q=${encodedAddress}`;
            break;
    }
    
    if (url) {
        window.open(url, '_blank');
    }
    
    // Fermer le menu
    const dropdown = document.getElementById('nav-dropdown-' + city);
    if (dropdown) {
        dropdown.classList.remove('show');
    }
}

// Fermer les menus de navigation en cliquant ailleurs
document.addEventListener('click', function(event) {
    if (!event.target.closest('.address-navigation')) {
        const allDropdowns = document.querySelectorAll('.navigation-dropdown');
        allDropdowns.forEach(menu => {
            menu.classList.remove('show');
        });
    }
});

// ============================================
// GESTION DES PRIX DES APPAREILS ÉLECTRONIQUES
// ============================================

// Fonction pour mettre à jour le prix selon le type d'appareil et la destination
function updateDevicePrice(destination, deviceType) {
    const devicePrices = getDevicePrices();
    if (!deviceType || !devicePrices[deviceType]) {
        const priceElement = document.getElementById('price-' + destination);
        if (priceElement) {
            priceElement.textContent = '';
        }
        const priceDisplay = document.getElementById('price-display-' + destination);
        if (priceDisplay) {
            priceDisplay.textContent = '';
        }
        return;
    }
    
    const device = devicePrices[deviceType];
    let priceText = '';
    
    // Pour Conakry (page conakry.html) - toutes les destinations affichent en GNF
    if (destination === 'montreal' || destination === 'newyork') {
        // Depuis Conakry vers Montréal ou New York - afficher en GNF
        const priceGNF = device.usd * USD_TO_GNF;
        priceText = `${priceGNF.toLocaleString('fr-FR')} GNF`;
        const priceElement = document.getElementById('price-' + destination);
        if (priceElement) {
            priceElement.textContent = priceText;
        }
    }
    // Pour Montréal (page montreal.html) - vers Conakry en USD
    else if (destination === 'conakry-mtl') {
        priceText = `$${device.usd}`;
        const priceElement = document.getElementById('price-' + destination);
        if (priceElement) {
            priceElement.textContent = priceText;
        }
        const priceDisplay = document.getElementById('price-display-' + destination);
        if (priceDisplay) {
            priceDisplay.textContent = priceText;
        }
    }
    // Pour New York (page newyork.html) - vers Conakry en USD
    else if (destination === 'conakry-ny') {
        priceText = `$${device.usd}`;
        const priceElement = document.getElementById('price-' + destination);
        if (priceElement) {
            priceElement.textContent = priceText;
        }
        const priceDisplay = document.getElementById('price-display-' + destination);
        if (priceDisplay) {
            priceDisplay.textContent = priceText;
        }
    }
}

// ============================================
// GESTION DES CLIENTS ET COLIS
// ============================================

// Générer un numéro de suivi unique
function generateTrackingNumber() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `DINE-${timestamp}-${random}`;
}

// Obtenir tous les clients
function getAllClients() {
    const clients = localStorage.getItem('clients');
    return clients ? JSON.parse(clients) : {};
}

// Sauvegarder les clients
function saveClients(clients) {
    localStorage.setItem('clients', JSON.stringify(clients));
}

// Obtenir un client par ID
function getClientById(clientId) {
    const clients = getAllClients();
    return clients[clientId] || null;
}

// Obtenir un client par email
function getClientByEmail(email) {
    const clients = getAllClients();
    for (const clientId in clients) {
        if (clients[clientId].email === email) {
            return { id: clientId, ...clients[clientId] };
        }
    }
    return null;
}

// Créer un nouveau client
function createClient(name, email, phone, password, birthdate = '', address = '') {
    const clients = getAllClients();
    const clientId = 'client_' + Date.now();
    const newClient = {
        id: clientId,
        name: name,
        email: email,
        phone: phone,
        password: password, // En production, utiliser un hash
        birthdate: birthdate || '', // Date de naissance (non modifiable)
        address: address || '', // Adresse (modifiable)
        active: true, // Par défaut, le compte est actif
        mustChangePassword: false, // Pas besoin de changer le mot de passe à la création
        createdAt: new Date().toISOString()
    };
    clients[clientId] = newClient;
    saveClients(clients);
    return newClient;
}

// Envoyer un email de bienvenue
async function sendWelcomeEmail(client) {
    const currentLangCode = currentLang || 'fr';
    
    // Utiliser le service d'envoi d'email si disponible
    if (typeof window !== 'undefined' && window.sendWelcomeEmail) {
        try {
            const result = await window.sendWelcomeEmail(client, currentLangCode);
            if (result) {
                console.log('✅ Email envoyé avec succès via le service');
                return true;
            }
        } catch (error) {
            console.error('❌ Erreur lors de l\'envoi de l\'email:', error);
        }
    }
    
    // Fallback: simulation si le service n'est pas disponible
    console.log('📧 Email de bienvenue (simulation) envoyé à:', client.email);
    return false;
}

// Envoyer un email de réinitialisation de mot de passe
async function sendPasswordResetEmailAsync(client, tempPassword, lang) {
    // Utiliser le service d'envoi d'email si disponible (depuis email-service.js)
    if (typeof window !== 'undefined' && window.sendPasswordResetEmail && typeof window.sendPasswordResetEmail === 'function') {
        try {
            const result = await window.sendPasswordResetEmail(client, tempPassword, lang);
            if (result) {
                console.log('✅ Email de réinitialisation envoyé avec succès via le service');
                return true;
            }
        } catch (error) {
            console.error('❌ Erreur lors de l\'envoi de l\'email de réinitialisation:', error);
        }
    }
    
    // Fallback: simulation si le service n'est pas disponible
    console.log('📧 Email de réinitialisation (simulation) envoyé à:', client.email);
    console.log('Mot de passe temporaire:', tempPassword);
    return false;
}

// Envoyer un SMS de bienvenue
async function sendWelcomeSMS(client) {
    const currentLangCode = currentLang || 'fr';
    
    // Utiliser le service d'envoi SMS si disponible
    if (typeof window !== 'undefined' && window.sendWelcomeSMS) {
        try {
            const result = await window.sendWelcomeSMS(client, currentLangCode);
            if (result) {
                console.log('✅ SMS envoyé avec succès via le service');
                return true;
            }
        } catch (error) {
            console.error('❌ Erreur lors de l\'envoi du SMS:', error);
        }
    }
    
    // Fallback: simulation si le service n'est pas disponible
    console.log('📱 SMS de bienvenue (simulation) envoyé au:', client.phone);
    return false;
}

// Générer un mot de passe temporaire
function generateTemporaryPassword() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let password = '';
    for (let i = 0; i < 12; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

// Réinitialiser le mot de passe d'un client (génère un mot de passe temporaire)
function resetClientPassword(email) {
    const client = getClientByEmail(email);
    if (!client) {
        return null;
    }
    
    const clients = getAllClients();
    const tempPassword = generateTemporaryPassword();
    
    // Mettre à jour le client avec le mot de passe temporaire
    clients[client.id].password = tempPassword;
    clients[client.id].mustChangePassword = true; // Forcer le changement à la prochaine connexion
    saveClients(clients);
    
    return {
        email: client.email,
        tempPassword: tempPassword
    };
}

// Activer/Désactiver un client
function toggleClientStatus(clientId) {
    const clients = getAllClients();
    if (clients[clientId]) {
        clients[clientId].active = !clients[clientId].active;
        saveClients(clients);
        return true;
    }
    return false;
}

// Charger et afficher les comptes clients dans l'admin
function loadAdminClients() {
    const clients = getAllClients();
    const tbody = document.getElementById('clients-table-body');
    const statsDiv = document.getElementById('clients-stats');
    const lang = translations[currentLang || 'fr'].admin;
    
    if (!tbody) return;
    
    // Calculer les statistiques
    const clientList = Object.values(clients);
    const totalClients = clientList.length;
    const activeClients = clientList.filter(c => c.active !== false).length;
    const inactiveClients = totalClients - activeClients;
    
    // Afficher les statistiques
    if (statsDiv) {
        statsDiv.innerHTML = `
            <div class="stat-card" style="background: var(--white); padding: 20px; border-radius: 8px; box-shadow: var(--shadow); text-align: center;">
                <h3 style="color: var(--primary-color); margin-bottom: 10px;">${totalClients}</h3>
                <p style="color: var(--text-light);">${lang.totalClients}</p>
            </div>
            <div class="stat-card" style="background: var(--white); padding: 20px; border-radius: 8px; box-shadow: var(--shadow); text-align: center;">
                <h3 style="color: #28a745; margin-bottom: 10px;">${activeClients}</h3>
                <p style="color: var(--text-light);">${lang.activeClients}</p>
            </div>
            <div class="stat-card" style="background: var(--white); padding: 20px; border-radius: 8px; box-shadow: var(--shadow); text-align: center;">
                <h3 style="color: #dc3545; margin-bottom: 10px;">${inactiveClients}</h3>
                <p style="color: var(--text-light);">${lang.inactiveClients}</p>
            </div>
        `;
    }
    
    // Afficher les clients dans le tableau
    tbody.innerHTML = '';
    
    if (clientList.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 40px;">${lang.noClients}</td></tr>`;
        return;
    }
    
    clientList.forEach(client => {
        const tr = document.createElement('tr');
        const statusClass = client.active !== false ? 'status-active' : 'status-inactive';
        const statusText = client.active !== false ? lang.active : lang.inactive;
        const actionText = client.active !== false ? lang.deactivate : lang.activate;
        
        tr.innerHTML = `
            <td>${client.name}</td>
            <td>${client.email}</td>
            <td>${client.phone}</td>
            <td><span class="${statusClass}" style="padding: 5px 10px; border-radius: 4px; font-weight: 500;">${statusText}</span></td>
            <td>${formatDate(client.createdAt)}</td>
            <td style="display: flex; gap: 10px; flex-wrap: wrap;">
                <button class="btn-view-details" data-client-id="${client.id}" style="padding: 5px 15px; border: none; border-radius: 4px; background: var(--primary-color); color: white; cursor: pointer;">
                    ${lang.viewDetails}
                </button>
                <button class="btn-toggle-status" data-client-id="${client.id}" style="padding: 5px 15px; border: none; border-radius: 4px; background: ${client.active !== false ? '#dc3545' : '#28a745'}; color: white; cursor: pointer;">
                    ${actionText}
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    // Ajouter les événements aux boutons
    const toggleButtons = document.querySelectorAll('.btn-toggle-status');
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const clientId = this.getAttribute('data-client-id');
            if (toggleClientStatus(clientId)) {
                loadAdminClients();
            }
        });
    });
    
    // Ajouter les événements aux boutons "Voir détails"
    const viewDetailsButtons = document.querySelectorAll('.btn-view-details');
    viewDetailsButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const clientId = this.getAttribute('data-client-id');
            showClientDetails(clientId);
        });
    });
}

// Afficher les détails complets d'un client (admin)
function showClientDetails(clientId) {
    const client = getClientById(clientId);
    if (!client) return;
    
    const modal = document.getElementById('client-details-modal');
    const modalContent = document.getElementById('client-details-content');
    const modalTitle = document.getElementById('client-details-title');
    const lang = translations[currentLang || 'fr'];
    
    if (!modal || !modalContent) return;
    
    // Récupérer tous les colis du client
    const clientPackages = getClientPackages(clientId);
    
    // Générer le contenu HTML
    let packagesHTML = '';
    if (clientPackages.length === 0) {
        packagesHTML = `<p style="text-align: center; color: var(--text-light); padding: 20px;">${lang.admin.noPackages}</p>`;
    } else {
        packagesHTML = '<div style="overflow-x: auto;"><table class="admin-table" style="margin-top: 20px;"><thead><tr><th>Numéro de suivi</th><th>De</th><th>Vers</th><th>Poids</th><th>Type</th><th>Statut</th><th>Date de création</th></tr></thead><tbody>';
        clientPackages.forEach(pkg => {
            const statusText = getStatusText(pkg.status, currentLang || 'fr');
            const statusClass = getStatusClass(pkg.status);
            packagesHTML += `
                <tr>
                    <td><strong>${pkg.trackingNumber}</strong></td>
                    <td>${pkg.from}</td>
                    <td>${pkg.to}</td>
                    <td>${pkg.weight}</td>
                    <td>${pkg.type}</td>
                    <td><span class="status-badge ${statusClass}" style="padding: 5px 10px; border-radius: 4px; font-weight: 500;">${statusText}</span></td>
                    <td>${formatDate(pkg.createdAt)}</td>
                </tr>
            `;
        });
        packagesHTML += '</tbody></table></div>';
    }
    
    modalContent.innerHTML = `
        <div style="margin-bottom: 30px;">
            <h3 style="color: var(--primary-color); margin-bottom: 20px;">${lang.admin.clientDetails}</h3>
            <div style="background: var(--bg-light); padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <div style="margin-bottom: 15px;">
                    <strong>${lang.admin.clientName}:</strong> ${client.name}
                </div>
                <div style="margin-bottom: 15px;">
                    <strong>${lang.admin.clientEmail}:</strong> ${client.email}
                </div>
                <div style="margin-bottom: 15px;">
                    <strong>${lang.admin.clientPhone}:</strong> ${client.phone}
                </div>
                <div style="margin-bottom: 15px;">
                    <strong>${lang.admin.clientPassword}:</strong> 
                    <code style="background: #f0f0f0; padding: 5px 10px; border-radius: 4px; font-family: monospace;">${client.password}</code>
                </div>
                <div style="margin-bottom: 15px;">
                    <strong>${lang.admin.clientStatus}:</strong> 
                    <span style="padding: 5px 10px; border-radius: 4px; background: ${client.active !== false ? '#28a745' : '#dc3545'}; color: white;">
                        ${client.active !== false ? lang.admin.active : lang.admin.inactive}
                    </span>
                </div>
                <div style="margin-bottom: 15px;">
                    <strong>${lang.admin.clientDate}:</strong> ${formatDate(client.createdAt)}
                </div>
            </div>
            
            <h3 style="color: var(--primary-color); margin-bottom: 20px; margin-top: 30px;">${lang.admin.clientPackages} (${clientPackages.length})</h3>
            ${packagesHTML}
        </div>
    `;
    
    modalTitle.textContent = lang.admin.clientDetails + ' - ' + client.name;
    modal.style.display = 'block';
    
    // Gérer la fermeture de la modale
    const closeBtn = document.getElementById('close-client-modal');
    if (closeBtn) {
        closeBtn.onclick = function() {
            modal.style.display = 'none';
        };
    }
    
    // Fermer en cliquant en dehors de la modale
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}

// Vérifier les identifiants de connexion
function loginClient(email, password) {
    const client = getClientByEmail(email);
    if (!client) {
        return { success: false, reason: 'notFound' }; // Email non trouvé
    }
    if (client.password !== password) {
        return { success: false, reason: 'wrongPassword' }; // Mot de passe incorrect
    }
    // Vérifier que le compte est actif
    if (client.active === false) {
        return { success: false, reason: 'inactive' }; // Compte désactivé
    }
    localStorage.setItem('currentClientId', client.id);
    
    // Vérifier si le client doit changer son mot de passe
    if (client.mustChangePassword === true) {
        return { success: true, mustChangePassword: true };
    }
    
    return { success: true, mustChangePassword: false };
}

// Déconnexion client
function logoutClient() {
    localStorage.removeItem('currentClientId');
    window.location.href = 'client-login.html';
}

// Obtenir tous les colis
function getAllPackages() {
    const packages = localStorage.getItem('packages');
    return packages ? JSON.parse(packages) : [];
}

// Sauvegarder les colis
function savePackages(packages) {
    localStorage.setItem('packages', JSON.stringify(packages));
}

// Obtenir les colis d'un client
function getClientPackages(clientId) {
    const allPackages = getAllPackages();
    return allPackages.filter(pkg => pkg.clientId === clientId);
}

// Obtenir un colis par numéro de suivi
function getPackageByTrackingNumber(trackingNumber) {
    const packages = getAllPackages();
    return packages.find(pkg => pkg.trackingNumber === trackingNumber) || null;
}

// Créer un nouveau colis
function createPackage(clientId, from, to, weight, type, status = 'pending') {
    const packages = getAllPackages();
    const trackingNumber = generateTrackingNumber();
    const lang = translations[currentLang || 'fr'].client;
    const newPackage = {
        id: 'pkg_' + Date.now(),
        clientId: clientId,
        trackingNumber: trackingNumber,
        from: from,
        to: to,
        weight: weight,
        type: type,
        status: status,
        createdAt: new Date().toISOString(),
        updates: [{
            status: status,
            date: new Date().toISOString(),
            message: lang.packageCreated
        }]
    };
    packages.push(newPackage);
    savePackages(packages);
    return newPackage;
}

// Mettre à jour le statut d'un colis
function updatePackageStatus(trackingNumber, newStatus, message) {
    const packages = getAllPackages();
    const pkgIndex = packages.findIndex(pkg => pkg.trackingNumber === trackingNumber);
    if (pkgIndex !== -1) {
        packages[pkgIndex].status = newStatus;
        packages[pkgIndex].updates.push({
            status: newStatus,
            date: new Date().toISOString(),
            message: message || `Statut changé en: ${newStatus}`
        });
        savePackages(packages);
        return packages[pkgIndex];
    }
    return null;
}

// Formater la date pour l'affichage
function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

// Obtenir le texte du statut selon la langue
function getStatusText(status, lang) {
    const statusTexts = translations[lang].client.packageStatus;
    return statusTexts[status] || status;
}

// Obtenir la classe CSS selon le statut
function getStatusClass(status) {
    const statusClasses = {
        'pending': 'status-pending',
        'booked': 'status-booked',
        'ready': 'status-ready',
        'boarded': 'status-boarded',
        'inTransit': 'status-in-transit',
        'arrived': 'status-arrived',
        'outForDelivery': 'status-out-for-delivery',
        'delivered': 'status-delivered',
        'cancelled': 'status-cancelled'
    };
    return statusClasses[status] || '';
}

// Charger et afficher les colis du client
function loadClientPackages() {
    const currentClientId = localStorage.getItem('currentClientId');
    if (!currentClientId) return;

    const packages = getClientPackages(currentClientId);
    const packagesList = document.getElementById('packages-list');
    const noPackagesMessage = document.getElementById('no-packages-message');
    
    if (!packagesList) return;

    if (packages.length === 0) {
        if (packagesList) packagesList.innerHTML = '';
        if (noPackagesMessage) noPackagesMessage.style.display = 'block';
        return;
    }

    if (noPackagesMessage) noPackagesMessage.style.display = 'none';

    const lang = translations[currentLang].client;
    packagesList.innerHTML = '';

    packages.forEach(pkg => {
        const packageCard = document.createElement('div');
        packageCard.className = 'package-card';
        packageCard.innerHTML = `
            <div class="package-header">
                <div class="package-tracking">
                    <strong>${lang.trackingNumberLabel}:</strong> ${pkg.trackingNumber}
                </div>
                <span class="status-badge ${getStatusClass(pkg.status)}">
                    ${getStatusText(pkg.status, currentLang)}
                </span>
            </div>
            <div class="package-details">
                <div class="package-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span><strong>${lang.from}:</strong> ${pkg.from}</span>
                </div>
                <div class="package-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span><strong>${lang.to}:</strong> ${pkg.to}</span>
                </div>
                <div class="package-detail">
                    <i class="fas fa-weight"></i>
                    <span><strong>${lang.weight}:</strong> ${pkg.weight}</span>
                </div>
                <div class="package-detail">
                    <i class="fas fa-box"></i>
                    <span><strong>${lang.type}:</strong> ${pkg.type}</span>
                </div>
                <div class="package-detail">
                    <i class="fas fa-calendar"></i>
                    <span><strong>${lang.date}:</strong> ${formatDate(pkg.createdAt)}</span>
                </div>
            </div>
            <div class="package-timeline">
                <h4>${lang.history}</h4>
                <div class="timeline">
                    ${pkg.updates.map(update => `
                        <div class="timeline-item">
                            <div class="timeline-marker"></div>
                            <div class="timeline-content">
                                <strong>${getStatusText(update.status, currentLang)}</strong>
                                <p>${update.message}</p>
                                <small>${formatDate(update.date)}</small>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        packagesList.appendChild(packageCard);
    });
}

// Charger les informations du client
function loadClientInfo() {
    const currentClientId = localStorage.getItem('currentClientId');
    if (!currentClientId) return;

    const client = getClientById(currentClientId);
    const clientInfo = document.getElementById('client-info');
    if (!clientInfo || !client) return;

    const lang = translations[currentLang].client;
    const addressDisplay = client.address ? client.address : (lang.noAddress || 'Non renseignée');
    const birthdateDisplay = client.birthdate ? formatDate(client.birthdate) : (lang.noBirthdate || 'Non renseignée');
    
    clientInfo.innerHTML = `
        <div class="info-item">
            <strong>${lang.nameLabel}</strong> ${client.name}
        </div>
        <div class="info-item">
            <strong>${lang.emailLabel}</strong> ${client.email}
        </div>
        <div class="info-item">
            <strong>${lang.phoneLabel}</strong> ${client.phone || (lang.notProvided || 'Non fourni')}
        </div>
        <div class="info-item">
            <strong>${lang.birthdateLabel || 'Date de naissance'}:</strong> ${birthdateDisplay}
        </div>
        <div class="info-item">
            <strong>${lang.addressLabel || 'Adresse'}:</strong> ${addressDisplay}
        </div>
    `;
    
    // Charger aussi dans le formulaire d'édition si les éléments existent
    const nameDisplay = document.getElementById('client-name-display');
    const birthdateDisplayEl = document.getElementById('client-birthdate-display');
    const editEmail = document.getElementById('edit-email');
    const editPhone = document.getElementById('edit-phone');
    const editAddress = document.getElementById('edit-address');
    
    if (nameDisplay) nameDisplay.textContent = client.name;
    if (birthdateDisplayEl) birthdateDisplayEl.textContent = birthdateDisplay;
    if (editEmail) editEmail.value = client.email || '';
    if (editPhone) editPhone.value = client.phone || '';
    if (editAddress) editAddress.value = client.address || '';
}

// Rechercher un colis par numéro de suivi
function searchPackageByTracking() {
    const trackingInput = document.getElementById('tracking-number-input');
    const trackingResult = document.getElementById('tracking-result');
    
    if (!trackingInput || !trackingResult) return;

    const trackingNumber = trackingInput.value.trim();
    const lang = translations[currentLang].client;
    
    if (!trackingNumber) {
        trackingResult.innerHTML = `<div class="error-message">${lang.enterTrackingNumber}</div>`;
        return;
    }

    const pkg = getPackageByTrackingNumber(trackingNumber);

    if (!pkg) {
        trackingResult.innerHTML = `<div class="error-message">${lang.noPackageFound}</div>`;
        return;
    }

    trackingResult.innerHTML = `
        <div class="package-card">
            <div class="package-header">
                <div class="package-tracking">
                    <strong>${lang.trackingNumberLabel}:</strong> ${pkg.trackingNumber}
                </div>
                <span class="status-badge ${getStatusClass(pkg.status)}">
                    ${getStatusText(pkg.status, currentLang)}
                </span>
            </div>
            <div class="package-details">
                <div class="package-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span><strong>${lang.from}:</strong> ${pkg.from}</span>
                </div>
                <div class="package-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span><strong>${lang.to}:</strong> ${pkg.to}</span>
                </div>
                <div class="package-detail">
                    <i class="fas fa-weight"></i>
                    <span><strong>${lang.weight}:</strong> ${pkg.weight}</span>
                </div>
                <div class="package-detail">
                    <i class="fas fa-box"></i>
                    <span><strong>${lang.type}:</strong> ${pkg.type}</span>
                </div>
                <div class="package-detail">
                    <i class="fas fa-calendar"></i>
                    <span><strong>${lang.date}:</strong> ${formatDate(pkg.createdAt)}</span>
                </div>
            </div>
            <div class="package-timeline">
                <h4>${lang.history}</h4>
                <div class="timeline">
                    ${pkg.updates.map(update => `
                        <div class="timeline-item">
                            <div class="timeline-marker"></div>
                            <div class="timeline-content">
                                <strong>${getStatusText(update.status, currentLang)}</strong>
                                <p>${update.message}</p>
                                <small>${formatDate(update.date)}</small>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

// Mise à jour de la page client login
function updateClientLoginPage(lang) {
    const elements = {
        'login-title': lang.client.loginTitle,
        'register-title': lang.client.registerTitle,
        'forgot-password-title': lang.client.resetPasswordTitle,
        'login-email-label': lang.client.email,
        'login-password-label': lang.client.password,
        'reset-email-label': lang.client.email,
        'reset-password-instructions': lang.client.resetPasswordInstructions,
        'register-name-label': lang.client.name,
        'register-email-label': lang.client.email,
        'register-phone-label': lang.client.phone,
        'register-birthdate-label': lang.client.birthdate,
        'register-address-label': lang.client.address,
        'register-password-label': lang.client.password,
        'register-confirm-password-label': lang.client.confirmPassword,
        'login-submit-btn': lang.client.login,
        'register-submit-btn': lang.client.register,
        'reset-submit-btn': lang.client.sendResetLink,
        'forgot-password-link': lang.client.forgotPassword,
        'back-to-login-link': lang.client.backToLogin
    };

    for (const [id, text] of Object.entries(elements)) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = text;
        }
    }
}

// Mise à jour de la page client dashboard
function updateClientDashboardPage(lang) {
    const elements = {
        'dashboard-welcome': lang.client.welcome,
        'dashboard-subtitle': lang.client.subtitle,
        'track-package-title': lang.client.trackPackage,
        'search-btn-text': lang.client.search,
        'my-packages-title': lang.client.myPackages,
        'my-info-title': lang.client.myInfo,
        'no-packages-text': lang.client.noPackages,
        'dashboard-destinations-title': lang.destinations.title,
        'departure-conakry': lang.departure.fromConakry,
        'departure-montreal': lang.departure.fromMontreal,
        'departure-newyork': lang.departure.fromNewYork,
        'change-password-section-title-text': lang.client.changePasswordSection,
        'show-change-password-btn-text': lang.client.showChangePassword,
        'current-password-label': lang.client.currentPassword,
        'new-password-dashboard-label': lang.client.newPassword,
        'confirm-new-password-dashboard-label': lang.client.confirmNewPassword,
        'dashboard-change-password-submit-btn-text': lang.client.save,
        'cancel-change-password-btn-text': lang.client.cancel,
        'account-settings-section-title-text': lang.client.accountSettings,
        'show-account-settings-btn-text': lang.client.showAccountSettings,
        'tab-info-text': lang.client.tabInfo,
        'tab-password-text': lang.client.tabPassword,
        'non-editable-label': lang.client.nonEditableInfo,
        'name-readonly-label': lang.client.nameReadonly,
        'birthdate-readonly-label': lang.client.birthdateReadonly,
        'edit-email-label': lang.client.editEmail,
        'edit-phone-label': lang.client.editPhone,
        'edit-address-label': lang.client.editAddress,
        'save-info-btn-text': lang.client.saveInfo,
        'cancel-account-settings-btn-text': lang.client.cancelSettings,
        'cancel-account-settings-btn-password-text': lang.client.cancelSettings
    };

    for (const [id, text] of Object.entries(elements)) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = text;
        }
    }

    const trackingInput = document.getElementById('tracking-number-input');
    if (trackingInput) {
        trackingInput.placeholder = lang.client.trackingNumber;
    }
}

// Mise à jour de la page de changement de mot de passe
function updateChangePasswordPage(lang) {
    const elements = {
        'change-password-title': lang.client.changePasswordTitle,
        'change-password-instructions': lang.client.changePasswordInstructions,
        'new-password-label': lang.client.newPassword,
        'confirm-new-password-label': lang.client.confirmNewPassword,
        'change-password-submit-btn': lang.client.changePassword
    };

    for (const [id, text] of Object.entries(elements)) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = text;
        }
    }
}

// ============================================
// GESTION DES PARAMÈTRES DU COMPTE (INFORMATIONS + MOT DE PASSE)
// ============================================

// Initialiser les paramètres du compte (onglet unique)
function initAccountSettings() {
    const showBtn = document.getElementById('show-account-settings-btn');
    const formContainer = document.getElementById('account-settings-form-container');
    const cancelBtns = document.querySelectorAll('#cancel-account-settings-btn, #cancel-account-settings-btn-password');
    const editInfoForm = document.getElementById('edit-client-info-form');
    const changePasswordForm = document.getElementById('dashboard-change-password-form');
    const tabButtons = document.querySelectorAll('.settings-tab-btn');
    const tabContents = document.querySelectorAll('.settings-tab-content');
    
    // Gestion de l'affichage/masquage du conteneur principal
    if (showBtn && formContainer) {
        showBtn.addEventListener('click', function() {
            formContainer.style.display = 'block';
            showBtn.style.display = 'none';
            // Recharger les informations pour s'assurer qu'elles sont à jour
            loadClientInfo();
            // Afficher le premier onglet
            showTab('info');
            // Réinitialiser les messages
            resetAllMessages();
        });
    }
    
    // Gestion des boutons Annuler
    cancelBtns.forEach(cancelBtn => {
        if (cancelBtn && formContainer && showBtn) {
            cancelBtn.addEventListener('click', function() {
                formContainer.style.display = 'none';
                showBtn.style.display = 'block';
                // Réinitialiser les formulaires avec les valeurs actuelles
                loadClientInfo();
                if (editInfoForm) editInfoForm.reset();
                if (changePasswordForm) changePasswordForm.reset();
                // Réinitialiser les messages
                resetAllMessages();
            });
        }
    });
    
    // Gestion des onglets
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            showTab(targetTab);
        });
    });
    
    function showTab(tabName) {
        // Retirer la classe active de tous les boutons et contenus
        tabButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.style.borderBottomColor = 'transparent';
            btn.style.color = '#666';
        });
        tabContents.forEach(content => {
            content.classList.remove('active');
            content.style.display = 'none';
        });
        
        // Ajouter la classe active au bouton et contenu sélectionnés
        const activeBtn = document.querySelector(`.settings-tab-btn[data-tab="${tabName}"]`);
        const activeContent = document.getElementById(`settings-tab-${tabName}`);
        if (activeBtn) {
            activeBtn.classList.add('active');
            activeBtn.style.borderBottomColor = '#1a5490';
            activeBtn.style.color = '#1a5490';
        }
        if (activeContent) {
            activeContent.classList.add('active');
            activeContent.style.display = 'block';
        }
    }
    
    function resetAllMessages() {
        const errorMsg1 = document.getElementById('edit-info-error-message');
        const successMsg1 = document.getElementById('edit-info-success-message');
        const errorMsg2 = document.getElementById('dashboard-change-password-error-message');
        const successMsg2 = document.getElementById('dashboard-change-password-success-message');
        if (errorMsg1) errorMsg1.style.display = 'none';
        if (successMsg1) successMsg1.style.display = 'none';
        if (errorMsg2) errorMsg2.style.display = 'none';
        if (successMsg2) successMsg2.style.display = 'none';
    }
    
    // Initialiser la modification des informations
    if (editInfoForm) {
        initEditClientInfo(editInfoForm, formContainer, showBtn);
    }
    
    // Initialiser le changement de mot de passe
    if (changePasswordForm) {
        initChangePasswordInDashboard(changePasswordForm, formContainer, showBtn);
    }
}

// Initialiser la modification des informations client
function initEditClientInfo(editInfoForm, formContainer, showBtn) {
    
    if (editInfoForm) {
        editInfoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const newEmail = document.getElementById('edit-email').value.trim();
            const newPhone = document.getElementById('edit-phone').value.trim();
            const newAddress = document.getElementById('edit-address').value.trim();
            const errorMsg = document.getElementById('edit-info-error-message');
            const successMsg = document.getElementById('edit-info-success-message');
            const lang = translations[currentLang || 'fr'].client;
            
            // Masquer les messages précédents
            if (errorMsg) errorMsg.style.display = 'none';
            if (successMsg) successMsg.style.display = 'none';
            
            // Vérifier que l'email est rempli
            if (!newEmail) {
                if (errorMsg) {
                    errorMsg.textContent = lang.invalidEmail || 'Veuillez entrer un email valide';
                    errorMsg.style.display = 'block';
                }
                return;
            }
            
            // Vérifier le format de l'email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(newEmail)) {
                if (errorMsg) {
                    errorMsg.textContent = lang.invalidEmail || 'Email invalide';
                    errorMsg.style.display = 'block';
                }
                return;
            }
            
            // Vérifier que le téléphone est rempli
            if (!newPhone) {
                if (errorMsg) {
                    errorMsg.textContent = lang.phoneRequired || 'Veuillez entrer un numéro de téléphone';
                    errorMsg.style.display = 'block';
                }
                return;
            }
            
            // Récupérer le client actuel
            const currentClientId = localStorage.getItem('currentClientId');
            if (!currentClientId) {
                if (errorMsg) {
                    errorMsg.textContent = lang.sessionExpired || 'Session expirée. Veuillez vous reconnecter.';
                    errorMsg.style.display = 'block';
                }
                return;
            }
            
            const client = getClientById(currentClientId);
            if (!client) {
                if (errorMsg) {
                    errorMsg.textContent = lang.clientNotFound || 'Client non trouvé. Veuillez vous reconnecter.';
                    errorMsg.style.display = 'block';
                }
                return;
            }
            
            // Vérifier si l'email est déjà utilisé par un autre compte
            if (newEmail !== client.email) {
                const existingClient = getClientByEmail(newEmail);
                if (existingClient && existingClient.id !== currentClientId) {
                    if (errorMsg) {
                        errorMsg.textContent = lang.emailAlreadyExists || 'Cet email est déjà utilisé par un autre compte';
                        errorMsg.style.display = 'block';
                    }
                    return;
                }
            }
            
            // Mettre à jour les informations du client
            const clients = getAllClients();
            if (clients[currentClientId]) {
                clients[currentClientId].email = newEmail;
                clients[currentClientId].phone = newPhone;
                clients[currentClientId].address = newAddress;
                saveClients(clients);
                
                // Afficher message de succès
                if (successMsg) {
                    successMsg.textContent = lang.infoUpdatedSuccess || 'Vos informations ont été mises à jour avec succès !';
                    successMsg.style.display = 'block';
                    if (errorMsg) errorMsg.style.display = 'none';
                }
                
                // Recharger les informations affichées
                loadClientInfo();
                
                // Masquer le message de succès après 3 secondes (sans fermer le formulaire)
                setTimeout(function() {
                    if (successMsg) successMsg.style.display = 'none';
                }, 3000);
            }
        });
    }
}

// ============================================
// GESTION DU CHANGEMENT DE MOT DE PASSE DANS LE DASHBOARD
// ============================================

// Initialiser le changement de mot de passe dans le dashboard
function initChangePasswordInDashboard(changePasswordForm, formContainer, showBtn) {
    if (changePasswordForm) {
        changePasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const currentPassword = document.getElementById('current-password').value;
            const newPassword = document.getElementById('new-password-dashboard').value;
            const confirmPassword = document.getElementById('confirm-new-password-dashboard').value;
            const errorMsg = document.getElementById('dashboard-change-password-error-message');
            const successMsg = document.getElementById('dashboard-change-password-success-message');
            const lang = translations[currentLang || 'fr'].client;
            
            // Masquer les messages précédents
            if (errorMsg) errorMsg.style.display = 'none';
            if (successMsg) successMsg.style.display = 'none';
            
            // Vérifier que tous les champs sont remplis
            if (!currentPassword || !newPassword || !confirmPassword) {
                if (errorMsg) {
                    errorMsg.textContent = lang.fillAllFields || 'Veuillez remplir tous les champs';
                    errorMsg.style.display = 'block';
                }
                return;
            }
            
            // Vérifier le mot de passe actuel
            const currentClientId = localStorage.getItem('currentClientId');
            if (!currentClientId) {
                if (errorMsg) {
                    errorMsg.textContent = lang.sessionExpired || 'Session expirée. Veuillez vous reconnecter.';
                    errorMsg.style.display = 'block';
                }
                return;
            }
            
            const client = getClientById(currentClientId);
            if (!client) {
                if (errorMsg) {
                    errorMsg.textContent = lang.clientNotFound || 'Client non trouvé. Veuillez vous reconnecter.';
                    errorMsg.style.display = 'block';
                }
                return;
            }
            
            // Vérifier que le mot de passe actuel est correct
            if (client.password !== currentPassword) {
                if (errorMsg) {
                    errorMsg.textContent = lang.wrongCurrentPassword || 'Le mot de passe actuel est incorrect';
                    errorMsg.style.display = 'block';
                }
                return;
            }
            
            // Vérifier que le nouveau mot de passe fait au moins 6 caractères
            if (newPassword.length < 6) {
                if (errorMsg) {
                    errorMsg.textContent = lang.passwordTooShort;
                    errorMsg.style.display = 'block';
                }
                return;
            }
            
            // Vérifier que les nouveaux mots de passe correspondent
            if (newPassword !== confirmPassword) {
                if (errorMsg) {
                    errorMsg.textContent = lang.passwordsDoNotMatch;
                    errorMsg.style.display = 'block';
                }
                return;
            }
            
            // Vérifier que le nouveau mot de passe est différent de l'ancien
            if (currentPassword === newPassword) {
                if (errorMsg) {
                    errorMsg.textContent = lang.passwordMustBeDifferent || 'Le nouveau mot de passe doit être différent de l\'ancien';
                    errorMsg.style.display = 'block';
                }
                return;
            }
            
            // Changer le mot de passe
            const clients = getAllClients();
            if (clients[currentClientId]) {
                clients[currentClientId].password = newPassword;
                clients[currentClientId].mustChangePassword = false; // S'assurer que ce n'est plus obligatoire
                saveClients(clients);
                
                // Afficher message de succès
                if (successMsg) {
                    successMsg.textContent = lang.passwordChangedSuccess || 'Votre mot de passe a été changé avec succès !';
                    successMsg.style.display = 'block';
                    if (errorMsg) errorMsg.style.display = 'none';
                }
                
                // Réinitialiser le formulaire
                changePasswordForm.reset();
                
                // Masquer le message de succès après 3 secondes (sans fermer le formulaire)
                setTimeout(function() {
                    if (successMsg) successMsg.style.display = 'none';
                }, 3000);
            }
        });
    }
}

// ============================================
// GESTION DES IDENTIFIANTS ADMIN
// ============================================

// Initialiser le formulaire de changement des identifiants admin
function initAdminCredentialsForm() {
    const form = document.getElementById('admin-credentials-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const currentPassword = document.getElementById('admin-current-password').value;
        const newUsername = document.getElementById('admin-new-username').value.trim();
        const newPassword = document.getElementById('admin-new-password').value;
        const confirmPassword = document.getElementById('admin-confirm-password').value;
        
        const errorMsg = document.getElementById('admin-credentials-error-message');
        const successMsg = document.getElementById('admin-credentials-success-message');
        const lang = translations[currentLang || 'fr'].admin;
        
        // Masquer les messages précédents
        if (errorMsg) errorMsg.style.display = 'none';
        if (successMsg) successMsg.style.display = 'none';
        
        // Vérifier que tous les champs sont remplis
        if (!currentPassword || !newUsername || !newPassword || !confirmPassword) {
            if (errorMsg) {
                errorMsg.textContent = lang.fillAllFields || 'Veuillez remplir tous les champs';
                errorMsg.style.display = 'block';
            }
            return;
        }
        
        // Vérifier la longueur du nom d'utilisateur
        if (newUsername.length < 3) {
            if (errorMsg) {
                errorMsg.textContent = lang.usernameTooShort || 'Le nom d\'utilisateur doit contenir au moins 3 caractères';
                errorMsg.style.display = 'block';
            }
            return;
        }
        
        // Vérifier la longueur du mot de passe
        if (newPassword.length < 6) {
            if (errorMsg) {
                errorMsg.textContent = lang.passwordTooShort || 'Le mot de passe doit contenir au moins 6 caractères';
                errorMsg.style.display = 'block';
            }
            return;
        }
        
        // Vérifier que les mots de passe correspondent
        if (newPassword !== confirmPassword) {
            if (errorMsg) {
                errorMsg.textContent = lang.passwordsDoNotMatch || 'Les mots de passe ne correspondent pas';
                errorMsg.style.display = 'block';
            }
            return;
        }
        
        // Vérifier le mot de passe actuel
        const credentials = getAdminCredentials();
        if (currentPassword !== credentials.password) {
            if (errorMsg) {
                errorMsg.textContent = lang.wrongCurrentPassword || 'Le mot de passe actuel est incorrect';
                errorMsg.style.display = 'block';
            }
            return;
        }
        
        // Mettre à jour les identifiants
        const newCredentials = {
            username: newUsername,
            password: newPassword
        };
        saveAdminCredentials(newCredentials);
        
        // Afficher message de succès
        if (successMsg) {
            successMsg.textContent = lang.credentialsUpdated || 'Identifiants modifiés avec succès ! Vous allez être déconnecté, veuillez vous reconnecter avec vos nouveaux identifiants.';
            successMsg.style.display = 'block';
            if (errorMsg) errorMsg.style.display = 'none';
        }
        
        // Réinitialiser le formulaire
        form.reset();
        
        // Déconnecter l'admin après 3 secondes
        setTimeout(function() {
            logoutAdmin();
        }, 3000);
    });
}

// ============================================
// GESTION DES ONGLETS ADMIN
// ============================================

// Initialiser les onglets admin
function initAdminTabs() {
    const tabButtons = document.querySelectorAll('.admin-tab-btn');
    const tabContents = document.querySelectorAll('.admin-tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Retirer la classe active de tous les boutons et contenus
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Afficher le contenu correspondant
            const targetContent = document.getElementById('tab-content-' + targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
    
    // Afficher le premier onglet par défaut
    if (tabButtons.length > 0 && tabContents.length > 0) {
        tabButtons[0].classList.add('active');
        tabContents[0].classList.add('active');
    }
}

// Initialiser les onglets de la page d'accueil
function initHomeTabs() {
    const tabButtons = document.querySelectorAll('.home-tab-btn');
    const tabContents = document.querySelectorAll('.home-tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Retirer la classe active de tous les boutons et contenus
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Afficher le contenu correspondant
            const targetContent = document.getElementById('tab-content-' + targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
    
    // Afficher le premier onglet par défaut
    if (tabButtons.length > 0 && tabContents.length > 0) {
        tabButtons[0].classList.add('active');
        tabContents[0].classList.add('active');
    }
}

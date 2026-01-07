/* ============================================
   Service d'envoi d'email et SMS
   Dine International Shipping
   ============================================ */

// Configuration des services d'envoi
const EMAIL_SERVICE_CONFIG = {
    // EmailJS Configuration
    // Obtenez vos clés sur https://www.emailjs.com/
    serviceId: 'YOUR_EMAILJS_SERVICE_ID',  // À remplacer par votre Service ID
    templateId: 'YOUR_EMAILJS_TEMPLATE_ID',  // À remplacer par votre Template ID
    publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',  // À remplacer par votre Public Key
    enabled: true  // Mettre à false pour désactiver l'envoi réel
};

const SMS_SERVICE_CONFIG = {
    // Twilio Configuration (ou autre service SMS)
    // Obtenez vos clés sur https://www.twilio.com/
    accountSid: 'YOUR_TWILIO_ACCOUNT_SID',  // À remplacer par votre Account SID
    authToken: 'YOUR_TWILIO_AUTH_TOKEN',  // À remplacer par votre Auth Token
    fromNumber: 'YOUR_TWILIO_PHONE_NUMBER',  // À remplacer par votre numéro Twilio
    enabled: false  // Mettre à true quand vous avez configuré Twilio
};

// Alternative: Service SMS gratuit (SMS Gateway API)
const SMS_GATEWAY_CONFIG = {
    apiUrl: 'https://api.sms-gateway.com/send',  // URL de l'API SMS
    apiKey: 'YOUR_SMS_API_KEY',  // Clé API
    enabled: false
};

// ============================================
// ENVOI D'EMAIL AVEC EMAILJS
// ============================================

/**
 * Envoyer un email avec EmailJS
 * @param {string} to - Adresse email du destinataire
 * @param {string} subject - Sujet de l'email
 * @param {string} body - Corps de l'email (HTML ou texte)
 * @param {string} recipientName - Nom du destinataire
 * @returns {Promise<boolean>} - True si l'envoi a réussi
 */
async function sendEmailWithEmailJS(to, subject, body, recipientName = '') {
    if (!EMAIL_SERVICE_CONFIG.enabled) {
        console.log('📧 Service email désactivé - Simulation d\'envoi');
        console.log('À:', to);
        console.log('Sujet:', subject);
        return false;
    }

    // Vérifier que EmailJS est chargé
    if (typeof emailjs === 'undefined') {
        console.error('❌ EmailJS n\'est pas chargé. Assurez-vous d\'inclure le script EmailJS.');
        return false;
    }

    try {
        // Initialiser EmailJS avec la clé publique
        emailjs.init(EMAIL_SERVICE_CONFIG.publicKey);

        // Préparer les paramètres du template
        const templateParams = {
            to_email: to,
            to_name: recipientName,
            subject: subject,
            message: body,
            from_name: 'Dine International Shipping',
            reply_to: 'noreply@dineinternational.com'
        };

        // Envoyer l'email
        const response = await emailjs.send(
            EMAIL_SERVICE_CONFIG.serviceId,
            EMAIL_SERVICE_CONFIG.templateId,
            templateParams
        );

        console.log('✅ Email envoyé avec succès:', response);
        return true;

    } catch (error) {
        console.error('❌ Erreur lors de l\'envoi de l\'email:', error);
        return false;
    }
}

/**
 * Envoyer un email via une API backend (alternative)
 * @param {string} to - Adresse email du destinataire
 * @param {string} subject - Sujet de l'email
 * @param {string} body - Corps de l'email
 * @returns {Promise<boolean>} - True si l'envoi a réussi
 */
async function sendEmailViaAPI(to, subject, body) {
    try {
        const response = await fetch('/api/send-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                to: to,
                subject: subject,
                body: body
            })
        });

        if (response.ok) {
            console.log('✅ Email envoyé via API backend');
            return true;
        } else {
            console.error('❌ Erreur API backend:', response.statusText);
            return false;
        }
    } catch (error) {
        console.error('❌ Erreur lors de l\'envoi via API:', error);
        return false;
    }
}

// ============================================
// ENVOI DE SMS
// ============================================

/**
 * Envoyer un SMS avec Twilio
 * @param {string} to - Numéro de téléphone du destinataire (format: +1234567890)
 * @param {string} message - Message SMS
 * @returns {Promise<boolean>} - True si l'envoi a réussi
 */
async function sendSMSWithTwilio(to, message) {
    if (!SMS_SERVICE_CONFIG.enabled) {
        console.log('📱 Service SMS désactivé - Simulation d\'envoi');
        console.log('À:', to);
        console.log('Message:', message);
        return false;
    }

    // Note: Twilio nécessite un backend pour sécuriser les clés API
    // Cette fonction devrait être appelée depuis votre backend
    try {
        const response = await fetch('/api/send-sms', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                to: to,
                message: message,
                accountSid: SMS_SERVICE_CONFIG.accountSid,
                authToken: SMS_SERVICE_CONFIG.authToken,
                from: SMS_SERVICE_CONFIG.fromNumber
            })
        });

        if (response.ok) {
            console.log('✅ SMS envoyé avec succès');
            return true;
        } else {
            console.error('❌ Erreur lors de l\'envoi du SMS:', response.statusText);
            return false;
        }
    } catch (error) {
        console.error('❌ Erreur lors de l\'envoi du SMS:', error);
        return false;
    }
}

/**
 * Envoyer un SMS via une API Gateway
 * @param {string} to - Numéro de téléphone
 * @param {string} message - Message SMS
 * @returns {Promise<boolean>} - True si l'envoi a réussi
 */
async function sendSMSViaGateway(to, message) {
    if (!SMS_GATEWAY_CONFIG.enabled) {
        console.log('📱 Service SMS Gateway désactivé - Simulation d\'envoi');
        return false;
    }

    try {
        const response = await fetch(SMS_GATEWAY_CONFIG.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${SMS_GATEWAY_CONFIG.apiKey}`
            },
            body: JSON.stringify({
                to: to,
                message: message
            })
        });

        if (response.ok) {
            console.log('✅ SMS envoyé via Gateway');
            return true;
        } else {
            console.error('❌ Erreur Gateway SMS:', response.statusText);
            return false;
        }
    } catch (error) {
        console.error('❌ Erreur lors de l\'envoi du SMS:', error);
        return false;
    }
}

// ============================================
// FONCTIONS PRINCIPALES D'ENVOI
// ============================================

/**
 * Envoyer un email de bienvenue
 * @param {Object} client - Objet client avec name, email, phone
 * @param {string} lang - Langue ('fr' ou 'en')
 * @returns {Promise<boolean>}
 */
async function sendWelcomeEmail(client, lang = 'fr') {
    const subject = lang === 'fr' ? 
        'Bienvenue chez Dine International Shipping' : 
        'Welcome to Dine International Shipping';
    
    const emailBody = lang === 'fr' ? `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #1a5490;">Bienvenue chez Dine International Shipping !</h2>
            <p>Bonjour <strong>${client.name}</strong>,</p>
            <p>Votre compte a été créé avec succès.</p>
            <p><strong>Vos informations de connexion :</strong></p>
            <ul>
                <li>Email : ${client.email}</li>
                <li>Mot de passe : (celui que vous avez choisi)</li>
            </ul>
            <p>Vous pouvez maintenant accéder à votre espace client pour :</p>
            <ul>
                <li>Suivre vos colis en temps réel</li>
                <li>Consulter vos informations</li>
                <li>Gérer vos envois</li>
            </ul>
            <p>Nous sommes ravis de vous compter parmi nos clients !</p>
            <p>Cordialement,<br>L'équipe Dine International Shipping</p>
        </div>
    ` : `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #1a5490;">Welcome to Dine International Shipping!</h2>
            <p>Hello <strong>${client.name}</strong>,</p>
            <p>Your account has been successfully created.</p>
            <p><strong>Your login credentials:</strong></p>
            <ul>
                <li>Email: ${client.email}</li>
                <li>Password: (the one you chose)</li>
            </ul>
            <p>You can now access your client space to:</p>
            <ul>
                <li>Track your packages in real time</li>
                <li>View your information</li>
                <li>Manage your shipments</li>
            </ul>
            <p>We are delighted to have you as a customer!</p>
            <p>Best regards,<br>The Dine International Shipping Team</p>
        </div>
    `;

    // Essayer d'envoyer avec EmailJS d'abord
    if (EMAIL_SERVICE_CONFIG.enabled) {
        return await sendEmailWithEmailJS(client.email, subject, emailBody, client.name);
    } else {
        // Fallback vers API backend
        return await sendEmailViaAPI(client.email, subject, emailBody);
    }
}

/**
 * Envoyer un SMS de bienvenue
 * @param {Object} client - Objet client avec name, email, phone
 * @param {string} lang - Langue ('fr' ou 'en')
 * @returns {Promise<boolean>}
 */
async function sendWelcomeSMS(client, lang = 'fr') {
    const smsMessage = lang === 'fr' ? 
        `Bienvenue ${client.name} ! Votre compte Dine International Shipping a été créé avec succès. Email: ${client.email}` :
        `Welcome ${client.name}! Your Dine International Shipping account has been created successfully. Email: ${client.email}`;

    // Essayer d'envoyer avec Twilio d'abord
    if (SMS_SERVICE_CONFIG.enabled) {
        return await sendSMSWithTwilio(client.phone, smsMessage);
    } else if (SMS_GATEWAY_CONFIG.enabled) {
        // Fallback vers Gateway SMS
        return await sendSMSViaGateway(client.phone, smsMessage);
    } else {
        console.log('📱 SMS simulé (aucun service configuré)');
        return false;
    }
}

/**
 * Envoyer un email de réinitialisation de mot de passe
 * @param {Object} client - Objet client avec name, email
 * @param {string} tempPassword - Mot de passe temporaire
 * @param {string} lang - Langue ('fr' ou 'en')
 * @returns {Promise<boolean>}
 */
async function sendPasswordResetEmail(client, tempPassword, lang = 'fr') {
    const subject = lang === 'fr' ? 
        'Réinitialisation de votre mot de passe - Dine International Shipping' : 
        'Password Reset - Dine International Shipping';
    
    const emailBody = lang === 'fr' ? `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #1a5490;">Réinitialisation de votre mot de passe</h2>
            <p>Bonjour <strong>${client.name}</strong>,</p>
            <p>Vous avez demandé la réinitialisation de votre mot de passe.</p>
            <p><strong>Votre nouveau mot de passe temporaire :</strong></p>
            <div style="background: #f0f0f0; padding: 15px; border-radius: 5px; margin: 20px 0; text-align: center;">
                <code style="font-size: 18px; font-weight: bold; color: #1a5490; letter-spacing: 2px;">${tempPassword}</code>
            </div>
            <p style="color: #dc3545; font-weight: bold;">⚠️ IMPORTANT :</p>
            <ul>
                <li>Ce mot de passe est temporaire</li>
                <li>Vous devrez le changer lors de votre prochaine connexion</li>
                <li>Ne partagez jamais votre mot de passe</li>
            </ul>
            <p>Pour vous connecter :</p>
            <ol>
                <li>Allez sur la page de connexion</li>
                <li>Entrez votre email : <strong>${client.email}</strong></li>
                <li>Entrez le mot de passe temporaire ci-dessus</li>
                <li>Vous serez redirigé pour changer votre mot de passe</li>
            </ol>
            <p>Si vous n'avez pas demandé cette réinitialisation, veuillez nous contacter immédiatement.</p>
            <p>Cordialement,<br>L'équipe Dine International Shipping</p>
        </div>
    ` : `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #1a5490;">Password Reset</h2>
            <p>Hello <strong>${client.name}</strong>,</p>
            <p>You have requested a password reset.</p>
            <p><strong>Your new temporary password:</strong></p>
            <div style="background: #f0f0f0; padding: 15px; border-radius: 5px; margin: 20px 0; text-align: center;">
                <code style="font-size: 18px; font-weight: bold; color: #1a5490; letter-spacing: 2px;">${tempPassword}</code>
            </div>
            <p style="color: #dc3545; font-weight: bold;">⚠️ IMPORTANT:</p>
            <ul>
                <li>This password is temporary</li>
                <li>You will need to change it on your next login</li>
                <li>Never share your password</li>
            </ul>
            <p>To log in:</p>
            <ol>
                <li>Go to the login page</li>
                <li>Enter your email: <strong>${client.email}</strong></li>
                <li>Enter the temporary password above</li>
                <li>You will be redirected to change your password</li>
            </ol>
            <p>If you did not request this reset, please contact us immediately.</p>
            <p>Best regards,<br>The Dine International Shipping Team</p>
        </div>
    `;

    // Essayer d'envoyer avec EmailJS d'abord
    if (EMAIL_SERVICE_CONFIG.enabled) {
        return await sendEmailWithEmailJS(client.email, subject, emailBody, client.name);
    } else {
        // Fallback vers API backend
        return await sendEmailViaAPI(client.email, subject, emailBody);
    }
}

// Exporter les fonctions globalement pour utilisation dans script.js
window.sendWelcomeEmail = sendWelcomeEmail;
window.sendWelcomeSMS = sendWelcomeSMS;
window.sendPasswordResetEmail = sendPasswordResetEmail;
window.sendEmailWithEmailJS = sendEmailWithEmailJS;
window.sendSMSWithTwilio = sendSMSWithTwilio;
window.EMAIL_SERVICE_CONFIG = EMAIL_SERVICE_CONFIG;
window.SMS_SERVICE_CONFIG = SMS_SERVICE_CONFIG;

// Exporter aussi pour Node.js si nécessaire
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        sendWelcomeEmail,
        sendWelcomeSMS,
        sendEmailWithEmailJS,
        sendSMSWithTwilio,
        EMAIL_SERVICE_CONFIG,
        SMS_SERVICE_CONFIG
    };
}


# Configuration des Services d'Envoi Email et SMS

Ce document explique comment configurer les services d'envoi d'email et SMS pour Dine International Shipping.

## 📧 Configuration EmailJS (Email)

### Étape 1 : Créer un compte EmailJS
1. Allez sur [https://www.emailjs.com/](https://www.emailjs.com/)
2. Créez un compte gratuit (200 emails/mois gratuits)
3. Connectez votre service email (Gmail, Outlook, etc.)

### Étape 2 : Obtenir vos clés
1. Dans le dashboard EmailJS, allez dans **Email Services**
2. Créez un nouveau service ou utilisez un existant
3. Notez votre **Service ID**

### Étape 3 : Créer un template
1. Allez dans **Email Templates**
2. Créez un nouveau template avec ces variables :
   - `{{to_name}}` - Nom du destinataire
   - `{{to_email}}` - Email du destinataire
   - `{{subject}}` - Sujet de l'email
   - `{{message}}` - Corps de l'email (HTML)
   - `{{from_name}}` - Nom de l'expéditeur
3. Notez votre **Template ID**

### Étape 4 : Obtenir la clé publique
1. Allez dans **Account** > **General**
2. Copiez votre **Public Key**

### Étape 5 : Configurer dans le code
Ouvrez `JS/email-service.js` et remplacez :

```javascript
const EMAIL_SERVICE_CONFIG = {
    serviceId: 'VOTRE_SERVICE_ID',      // Remplacez par votre Service ID
    templateId: 'VOTRE_TEMPLATE_ID',   // Remplacez par votre Template ID
    publicKey: 'VOTRE_PUBLIC_KEY',     // Remplacez par votre Public Key
    enabled: true                       // Activez le service
};
```

## 📱 Configuration SMS (Twilio)

### Option 1 : Twilio (Recommandé)

#### Étape 1 : Créer un compte Twilio
1. Allez sur [https://www.twilio.com/](https://www.twilio.com/)
2. Créez un compte (essai gratuit disponible)
3. Vérifiez votre numéro de téléphone

#### Étape 2 : Obtenir vos clés
1. Dans le dashboard Twilio, allez dans **Console**
2. Notez votre **Account SID**
3. Notez votre **Auth Token**
4. Notez votre **Phone Number** (numéro Twilio)

#### Étape 3 : Configurer dans le code
Ouvrez `JS/email-service.js` et remplacez :

```javascript
const SMS_SERVICE_CONFIG = {
    accountSid: 'VOTRE_ACCOUNT_SID',        // Remplacez par votre Account SID
    authToken: 'VOTRE_AUTH_TOKEN',          // Remplacez par votre Auth Token
    fromNumber: 'VOTRE_NUMERO_TWILIO',      // Remplacez par votre numéro Twilio (format: +1234567890)
    enabled: true                           // Activez le service
};
```

**⚠️ IMPORTANT :** Pour la sécurité, Twilio nécessite un backend. Créez un endpoint API sur votre serveur qui appelle Twilio.

### Option 2 : Service SMS Gateway

Si vous utilisez un autre service SMS, configurez :

```javascript
const SMS_GATEWAY_CONFIG = {
    apiUrl: 'https://votre-api-sms.com/send',  // URL de l'API
    apiKey: 'VOTRE_CLE_API',                    // Clé API
    enabled: true                               // Activez le service
};
```

## 🔧 Configuration Backend (Recommandé pour SMS)

Pour sécuriser vos clés API, créez un backend qui gère l'envoi SMS.

### Exemple Node.js/Express

```javascript
// server.js
const express = require('express');
const twilio = require('twilio');
const app = express();

app.use(express.json());

app.post('/api/send-sms', async (req, res) => {
    const { to, message } = req.body;
    
    const client = twilio(
        process.env.TWILIO_ACCOUNT_SID,
        process.env.TWILIO_AUTH_TOKEN
    );
    
    try {
        const result = await client.messages.create({
            body: message,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: to
        });
        
        res.json({ success: true, sid: result.sid });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

## ✅ Test de Configuration

1. Ouvrez la console du navigateur (F12)
2. Créez un nouveau compte client
3. Vérifiez les logs dans la console :
   - `✅ Email envoyé avec succès via le service` = EmailJS fonctionne
   - `✅ SMS envoyé avec succès via le service` = SMS fonctionne
   - Messages avec "simulation" = Service non configuré

## 🔒 Sécurité

- **Ne commitez JAMAIS vos clés API dans Git**
- Utilisez des variables d'environnement pour les clés
- Pour la production, utilisez un backend pour SMS
- Limitez les permissions de vos clés API

## 📝 Notes

- EmailJS fonctionne directement depuis le frontend (gratuit jusqu'à 200 emails/mois)
- Twilio nécessite un backend pour sécuriser les clés
- Les services sont désactivés par défaut (simulation)
- Activez `enabled: true` une fois configuré

## 🆘 Support

- EmailJS : [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- Twilio : [https://www.twilio.com/docs](https://www.twilio.com/docs)


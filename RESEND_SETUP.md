# 📧 Configuration Resend pour DJ Simo

Ce guide vous explique comment configurer l'envoi d'emails automatiques avec Resend pour le site de DJ Simo.

## 🚀 Étapes de configuration

### 1. Créer un compte Resend

1. Rendez-vous sur [resend.com](https://resend.com)
2. Créez un compte gratuit
3. Validez votre email

### 2. Obtenir votre clé API

1. Connectez-vous à votre dashboard Resend
2. Allez dans **API Keys** dans le menu
3. Cliquez sur **Create API Key**
4. Donnez un nom à votre clé (ex: "DJ Simo Website")
5. Copiez la clé générée (elle commence par `re_`)

### 3. Configurer les variables d'environnement

Créez un fichier `.env.local` à la racine du projet :

```bash
# Resend API Key
RESEND_API_KEY=re_votre_cle_api_ici
```

⚠️ **Important** : Remplacez `re_votre_cle_api_ici` par votre vraie clé API Resend.

### 4. Vérifier le domaine (Optionnel mais recommandé)

1. Dans votre dashboard Resend, allez dans **Domains**
2. Ajoutez votre domaine (ex: `djsimo.fr`)
3. Suivez les instructions pour configurer les enregistrements DNS
4. Une fois vérifié, modifiez le `from` dans les fichiers API :
   ```typescript
   from: 'DJ Simo <contact@djsimo.fr>', // au lieu de onboarding@resend.dev
   ```

## 🧪 Tester la configuration

### Test rapide via l'API

1. Démarrez le serveur de développement :

   ```bash
   npm run dev
   ```

2. Ouvrez votre navigateur et allez sur :

   ```
   http://localhost:3000/api/test-email
   ```

3. Si tout est configuré correctement, vous devriez voir :

   ```json
   {
     "success": true,
     "message": "Test email sent successfully to djsimoz@outlook.fr"
   }
   ```

4. Vérifiez votre boîte mail `djsimoz@outlook.fr` pour voir l'email de test

### Test via le formulaire de contact

1. Allez sur votre site : `http://localhost:3000`
2. Descendez jusqu'à la section "Contact"
3. Remplissez le formulaire et cliquez sur "Envoyer la Demande"
4. Vous devriez voir un message de succès et recevoir un email

## ✨ Fonctionnalités

### Email automatique lors d'une demande de devis

- **Design moderne** avec dégradés et style professionnel
- **Informations complètes** du client (nom, email, téléphone, type d'événement)
- **Message personnalisé** du client
- **Boutons d'action** pour appeler ou répondre par email
- **Responsive** pour une lecture parfaite sur mobile

### Contenu de l'email

- Header avec logo DJ Simo
- Notification d'urgence pour encourager une réponse rapide
- Détails du client bien organisés
- Conseils pour maximiser les chances de succès
- Footer avec toutes les informations de contact

## 🔧 Personnalisation

### Modifier l'email de destination

Dans `src/app/api/send-email/route.ts`, ligne 247 :

```typescript
to: ['djsimoz@outlook.fr'], // Changez cette adresse
```

### Modifier le design

Le template HTML complet se trouve dans les fichiers API. Vous pouvez :

- Changer les couleurs des dégradés
- Modifier la structure HTML
- Ajouter des éléments (images, liens sociaux, etc.)

### Ajouter des champs au formulaire

1. Modifiez `ContactSection.tsx` pour ajouter les champs
2. Mettez à jour l'API pour traiter les nouveaux champs
3. Ajoutez les nouvelles informations au template email

## 🛠️ Troubleshooting

### "Failed to send email"

- Vérifiez que votre clé API est correcte
- Assurez-vous que le fichier `.env.local` est à la racine du projet
- Redémarrez le serveur après avoir ajouté la clé API

### Email non reçu

- Vérifiez les spams/indésirables
- Avec le plan gratuit Resend, vous êtes limité à 100 emails/mois
- Vérifiez que l'adresse email est correcte

### Erreur de domaine

- Si vous utilisez `onboarding@resend.dev`, pas besoin de configuration
- Pour un domaine personnalisé, suivez la section "Vérifier le domaine"

## 📈 Limites du plan gratuit Resend

- **100 emails/mois**
- **1 domaine vérifié**
- **Support communautaire**

Pour plus d'emails, considérez un upgrade vers un plan payant.

## 🎯 Prochaines étapes recommandées

1. **Configurer un domaine personnalisé** pour des emails plus professionnels
2. **Ajouter une base de données** pour stocker les demandes
3. **Créer un dashboard admin** pour gérer les demandes
4. **Configurer des notifications SMS** avec Twilio
5. **Ajouter Google Analytics** pour tracker les conversions

---

💡 **Besoin d'aide ?** Consultez la [documentation Resend](https://resend.com/docs) ou contactez le support technique.

# 📋 Taskmaster - Gestionnaire de Tâches

![Taskmaster Logo](Logo.png)

## 🎯 Description

Taskmaster est une application web moderne de gestion de tâches développée en HTML, CSS et JavaScript vanilla. Elle permet de créer, organiser et suivre vos tâches quotidiennes avec une interface intuitive et élégante.

## ✨ Fonctionnalités

### 🔧 Fonctionnalités principales
- ✅ **Ajout de tâches** : Créez facilement de nouvelles tâches
- ☑️ **Cocher/Décocher** : Marquez vos tâches comme terminées
- 🗑️ **Suppression** : Supprimez les tâches terminées
- 💾 **Sauvegarde automatique** : Vos tâches sont sauvegardées localement
- 📱 **Design responsive** : Fonctionne sur tous les appareils

### 🎨 Interface utilisateur
- **Design moderne** : Interface épurée et professionnelle
- **Animations fluides** : Transitions CSS pour une meilleure UX
- **Logo intégré** : Identité visuelle cohérente
- **Couleurs harmonieuses** : Palette de couleurs moderne

## 🚀 Installation et utilisation

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Aucune installation supplémentaire requise

### Installation
1. **Clonez le repository** :
   ```bash
   git clone https://github.com/votre-username/taskmaster.git
   cd taskmaster
   ```

2. **Ouvrez le fichier** :
   - Ouvrez `index.html` dans votre navigateur
   - Ou utilisez un serveur local (recommandé)

3. **Serveur local** (optionnel) :
   ```bash
   # Avec Python
   python -m http.server 8000
   
   # Avec Node.js
   npx serve .
   
   # Avec PHP
   php -S localhost:8000
   ```

## 📁 Structure du projet

```
taskmaster/
├── index.html          # Page principale
├── style.css           # Styles CSS
├── script.js           # Logique JavaScript
├── Logo.png            # Logo de l'application
├── Logo@2x.svg         # Logo vectoriel
├── .gitignore          # Fichiers à ignorer par Git
└── README.md           # Documentation
```

## 🛠️ Technologies utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Styles modernes avec Flexbox
- **JavaScript ES6+** : Logique de l'application
- **LocalStorage** : Sauvegarde des données
- **Google Fonts** : Police Roboto

## 📖 Guide d'utilisation

### Ajouter une tâche
1. Tapez votre tâche dans le champ de saisie
2. Cliquez sur "Ajouter" ou appuyez sur Entrée
3. La tâche apparaît dans la liste

### Gérer les tâches
- **Cocher** : Cliquez sur la case à cocher ou sur le texte
- **Supprimer** : Cliquez sur le bouton rouge "×"
- **Sauvegarde** : Automatique à chaque modification

### Fonctionnalités avancées
- **Persistance** : Vos tâches sont sauvegardées dans le navigateur
- **Responsive** : Interface adaptée aux mobiles et tablettes
- **Accessibilité** : Navigation au clavier et lecteurs d'écran

## 🔧 Développement

### Structure du code JavaScript
Le code est organisé en sections claires :
1. **Initialisation** : Chargement de la page
2. **Fonctions utilitaires** : Création, ajout, modification, suppression
3. **Gestion des événements** : Interactions utilisateur
4. **Sauvegarde et chargement** : Persistance des données

### Gestion d'erreurs
- **Try-catch** : Gestion robuste des erreurs
- **Messages utilisateur** : Feedback en cas d'erreur
- **Logging** : Messages de débogage dans la console

### Personnalisation
- **Couleurs** : Modifiez les variables CSS
- **Polices** : Changez la police Google Fonts
- **Logo** : Remplacez les fichiers Logo.png et Logo@2x.svg

## 🐛 Dépannage

### Problèmes courants
- **Tâches non sauvegardées** : Vérifiez que localStorage est activé
- **Logo non affiché** : Vérifiez les chemins des images
- **Styles non appliqués** : Vérifiez le chemin vers style.css

### Console de débogage
Ouvrez la console (F12) pour voir les messages de débogage :
- ✅ Succès des opérations
- ❌ Erreurs détectées
- 📝 Création de tâches
- 💾 Sauvegarde des données

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. **Fork** le projet
2. **Créez** une branche pour votre fonctionnalité
3. **Commitez** vos changements
4. **Poussez** vers la branche
5. **Ouvrez** une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

Développé avec ❤️ pour simplifier la gestion des tâches quotidiennes.

## 🔮 Roadmap

### Fonctionnalités futures
- [ ] Catégories de tâches
- [ ] Dates d'échéance
- [ ] Priorités
- [ ] Synchronisation cloud
- [ ] Mode sombre
- [ ] Export/Import des tâches

---

**Taskmaster** - Prenez le contrôle de votre quotidien ! 🚀

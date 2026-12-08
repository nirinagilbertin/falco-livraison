
# IDENTIFIANTS D'ACCÈS — FALCO LIVRAISON

Ce document regroupe les informations de connexion des différents comptes disponibles dans l'application Falco Livraison.

## 1. Informations générales

L'application dispose de plusieurs profils utilisateurs permettant de tester les fonctionnalités selon les rôles :

- Administrateur
- Gestionnaire
- Superviseur
- Livreur
- Expéditeur (client ou partenaire commercial)

### Mots de passe

| Type de compte          | Mot de passe |
| ----------------------: | ------------ |
| Administrateur          | `123@admin`  |
| Tous les autres comptes | `123@falco`  |

## 2. Liste des comptes

| ID | Nom d'utilisateur | Adresse e-mail              | Rôle           | Mot de passe | Statut   |
| -: | ----------------- | --------------------------- | -------------- | ------------ | -------- |
| 1  | admin             | admin@falco.local           | Administrateur | `123@admin`  | Actif    |
| 3  | livreur_mwhslwvu  | livreur.mwhslwvu@test.local | Livreur        | `123@falco`  | Suspendu |
| 4  | client_mwhslwvu   | client.mwhslwvu@test.local  | Expéditeur     | `123@falco`  | Actif    |
| 5  | Testeur           | commercant@test.com         | Expéditeur     | `123@falco`  | Actif    |
| 6  | Agrivet           | agrivet@gmail.com           | Expéditeur     | `123@falco`  | Actif    |
| 7  | gest.rakoto       | gestionnaire@falco.local    | Gestionnaire   | `123@falco`  | Actif    |
| 8  | livreur.rabe      | livreur@falco.local         | Livreur        | `123@falco`  | Actif    |
| 9  | koto              | koto@gmail.com              | Gestionnaire   | `123@falco`  | Actif    |
| 10 | rene              | renep@gmail.com             | Livreur        | `123@falco`  | Actif    |
| 11 | fetra             | fetra@test.com              | Gestionnaire   | `123@falco`  | Actif    |
| 13 | fianaroi          | fianaroi@gmail.com          | Livreur        | `123@falco`  | Actif    |
| 14 | super             | super@falco.local           | Superviseur    | `123@falco`  | Actif    |

## 3. Remarques sur les comptes

- Le compte administrateur utilise un mot de passe spécifique : `123@admin`.
- Tous les autres comptes utilisent le mot de passe commun : `123@falco`.
- Le compte `livreur_mwhslwvu` est suspendu et ne peut pas être utilisé pour une connexion normale.
- Les comptes `gest.rakoto` et `livreur.rabe` sont configurés avec l'indicateur de mot de passe temporaire activé. Un changement de mot de passe peut donc être demandé lors de leur première connexion.


## 4. Accès et simulation du livreur

Le profil **Livreur ne dispose pas d'une interface Web** dans cette version de l'application.

Pour simuler les opérations effectuées par un livreur, il est nécessaire d'utiliser directement l'API backend à l'aide d'un outil de test HTTP tel que **Postman** ou **Bruno**.

Les tests peuvent notamment porter sur :
- L'authentification du livreur.
- La consultation des livraisons qui lui sont affectées.
- La mise à jour du statut des livraisons.
- La simulation des différentes étapes de prise en charge et de livraison.
- La remontée des informations nécessaires au suivi des livraisons.

Il faut utiliser les identifiants du compte livreur actif et le token JWT obtenu après authentification pour effectuer les requêtes API autorisées.

**Remarque :** les opérations du livreur doivent être simulées via l'API et non depuis l'interface Web.

## 5. Sécurité

Les mots de passe sont stockés sous forme de hash bcrypt dans la base de données. Les mots de passe en clair indiqués dans ce document correspondent aux identifiants de test configurés pour l'application.

**Important :** ces identifiants sont destinés à l'environnement de démonstration et de test du projet. Il est recommandé de modifier les mots de passe communs avant toute utilisation en production.

---

**Projet :** Falco Livraison  
**Document :** Identifiants d'accès
**Version :** Vérification du projet

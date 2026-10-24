import { Code } from '@phosphor-icons/react/dist/csr/Code';
import { DeviceMobile } from '@phosphor-icons/react/dist/csr/DeviceMobile';
import { Stack } from '@phosphor-icons/react/dist/csr/Stack';
import { Database } from '@phosphor-icons/react/dist/csr/Database';
import { AddressBook } from '@phosphor-icons/react/dist/csr/AddressBook';
import { Receipt } from '@phosphor-icons/react/dist/csr/Receipt';
import { Scan } from '@phosphor-icons/react/dist/csr/Scan';

export const links = {
  github: 'https://github.com/mohcinekh1',
  linkedin: 'https://www.linkedin.com/in/mohcine-khafif-00aa42367/',
  email: 'mohcinekhafif.1@gmail.com',
};

export const projectFilters = ['Tous', 'Frontend', 'Backend', 'Mobile'];

export const projects = [
  {
    id: 'speedxcar', title: 'SpeedXCar', category: 'APPLICATION WEB / AUTOMOBILE', domains: ['Frontend', 'Backend'],
    tagline: 'Le bon véhicule. Une expérience fluide.',
    description: 'Une application de location automobile avec un catalogue Angular et une API Spring Boot. Elle réunit filtres, fiches véhicules, authentification JWT et administration du parc dans une base MySQL. Le module de réservation est en cours de développement.',
    short: 'Un catalogue automobile et son espace d’administration.',
    image: '/images/speedxcar.jpg', alt: 'Voiture de sport noire, visuel issu du projet SpeedXCar', color: 'project-speedxcar',
    stack: ['Angular', 'Spring Boot', 'MySQL', 'JWT'],
    features: ['Catalogue de véhicules avec filtres par catégorie', 'Fiches détaillées et parcours de découverte', 'Inscription et connexion sécurisées avec JWT', 'Administration du parc et gestion des disponibilités'],
    url: 'https://github.com/mohcinekh1/speedxcar-devops',
  },
  {
    id: 'hospital-sync', title: 'Hospital Sync', category: 'BACKEND / SYNCHRONISATION', domains: ['Backend'],
    tagline: 'Les données synchronisées. Les sites connectés.',
    description: 'Un projet backend PHP de synchronisation de bases de données pour plusieurs sites hospitaliers. Les changements PostgreSQL transitent par Debezium et Kafka, puis sont appliqués à deux bases MySQL. Ce prototype explore la réplication des données et des évolutions de schéma.',
    short: 'Des données hospitalières synchronisées avec Kafka et Debezium.',
    image: '/images/hospital-sync.jpg', alt: 'Illustration de trois bases de données reliées autour d’un symbole médical', color: 'project-hospital',
    stack: ['PHP', 'Kafka', 'PostgreSQL', 'MySQL', 'Debezium', 'Docker'],
    features: ['Capture des changements PostgreSQL avec Debezium et Kafka', 'Propagation des insertions, modifications et suppressions vers MySQL', 'Traduction des évolutions de schéma SQL prises en charge', 'Suivi des événements, historique des migrations et journaux JSON'],
    url: 'https://github.com/mohcinekh1/hospital-SYNC',
  },
  {
    id: 'flancer', title: 'Flancer', category: 'PLATEFORME / FULL STACK', domains: ['Frontend', 'Backend'],
    tagline: 'Connecter les talents. Donner vie aux projets.',
    description: 'Une plateforme qui connecte freelances et clients. Profils, services, commandes et messagerie sont réunis dans une application React avec un backend Node.js et une base MongoDB.',
    short: 'Une plateforme de services pour freelances et clients.',
    image: '/images/flancer.png', alt: 'Carnet de travail et de croissance utilisé dans le projet Flancer', color: 'project-freelance',
    stack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    features: ['Création de profils et publication de services', 'Gestion des commandes et avis utilisateurs', 'Conversations et messagerie entre utilisateurs', 'Intégration des paiements Stripe et authentification JWT'],
    url: 'https://github.com/mohcinekh1/Flancer',
  },
  {
    id: 'shoes', title: 'Shoes Mobile', category: 'APPLICATION MOBILE / E-COMMERCE', domains: ['Mobile', 'Backend'],
    tagline: 'Le bon style. Toujours à portée de main.',
    description: 'Une application mobile de vente de sneakers construite avec React Native et Expo, accompagnée d’une API Node.js / Express et d’une base MySQL.',
    short: 'Une expérience shopping sneakers pensée pour le mobile.',
    image: '/images/shoes.jpg', alt: 'Sneaker Nike verte, photographie utilisée dans Shoes Mobile', color: 'project-shoes',
    stack: ['React Native', 'Expo', 'Node.js', 'MySQL'],
    features: ['Catalogue et fiches produits', 'Panier et favoris', 'Profils, adresses et commandes', 'API REST avec Express et MySQL'],
    url: 'https://github.com/mohcinekh1/Shoes_mobile',
  },
  {
    id: 'gestion-factures', title: 'Gestion des factures', category: 'APPLICATION MÉTIER / FULL STACK', domains: ['Frontend', 'Backend'],
    tagline: 'La facturation claire. La gestion simplifiée.',
    description: 'Une application de facturation pour PME avec une interface React et Material UI, une API Spring Boot et MongoDB. Firebase Authentication sécurise les accès ; les espaces utilisateur et administrateur accompagnent le suivi des factures, des clients et des sociétés.',
    short: 'Factures, clients et sociétés dans une application complète.',
    icon: Receipt, color: 'project-invoices project-illustration',
    stack: ['React', 'Spring Boot', 'MongoDB', 'Firebase Auth', 'Material UI'],
    features: ['Création, calcul et validation des factures', 'Gestion des clients, articles et sociétés', 'Exports PDF et Excel, signature et QR code', 'Tableaux de bord, notifications et gestion multi-devise'],
    url: 'https://github.com/mohcinekh1/Gestion-factures',
  },
  {
    id: 'elegantvogue', title: 'ElegantVogue', category: 'E-COMMERCE / FULL STACK', domains: ['Frontend', 'Backend'],
    tagline: 'La mode rencontre une expérience bien pensée.',
    description: 'Une boutique de mode développée en ASP.NET Core MVC sur .NET 8. Du catalogue au passage de commande simplifié, avec un espace d’administration, des comptes par rôles et une base SQL Server gérée avec Entity Framework Core.',
    short: 'Une boutique de mode, du catalogue au passage de commande.',
    image: '/images/elegantvogue.jpg', alt: 'Photographie de mode issue du projet ElegantVogue', color: 'project-fashion',
    stack: ['ASP.NET Core', 'C#', 'SQL Server', 'Entity Framework'],
    features: ['Catalogue avec couleurs, tailles et gestion du stock', 'Panier par session et passage de commande', 'Authentification et rôles avec ASP.NET Identity', 'Administration des produits et migrations avec EF Core'],
    url: 'https://github.com/mohcinekh1/ElegantVogue1',
  },
  {
    id: 'contacts', title: 'Répertoire Contact', category: 'APPLICATION MOBILE / DONNÉES GRAPHE', domains: ['Mobile', 'Backend'],
    tagline: 'Les bons contacts. Les liens qui comptent.',
    description: 'Une application mobile de gestion des contacts et de leurs relations. React Native et Expo côté mobile, Node.js et TypeScript côté serveur, avec Neo4j pour représenter et conserver l’historique du réseau de relations.',
    short: 'Les contacts et leurs relations, réunis avec Neo4j.',
    icon: AddressBook, color: 'project-contacts project-illustration',
    stack: ['React Native', 'TypeScript', 'Neo4j', 'Express'],
    features: ['Création, modification et suppression des contacts', 'Relations entre amis, famille et collègues', 'Historique des relations supprimées', 'API Express et base de données graphe Neo4j'],
    url: 'https://github.com/mohcinekh1/Repertoire_contact',
  },
  {
    id: 'smart-scanner', title: 'Smart Scanner', category: 'ANDROID / VISION PAR ORDINATEUR', domains: ['Mobile'],
    tagline: 'Voir. Reconnaître. Comprendre.',
    description: 'Une application Android native de reconnaissance de matériel informatique avec CameraX et TensorFlow Lite. L’interface Java affiche les résultats de classification, leur score de confiance et le temps d’inférence. Le modèle TensorFlow Lite doit être fourni pour lancer l’analyse.',
    short: 'La reconnaissance visuelle de matériel PC sur Android.',
    icon: Scan, color: 'project-scanner project-illustration',
    stack: ['Android', 'Java', 'TensorFlow Lite', 'CameraX'],
    features: ['Classification en direct depuis la caméra', 'Scores de confiance et temps d’inférence', 'Capture, mode pause et historique local', 'Paramètres de détection et choix du moteur d’inférence'],
    url: 'https://github.com/mohcinekh1/Smart-Scanner',
  },
];

export const expertise = [
  { title: 'Développement web', description: 'Des interfaces réactives, lisibles et soignées, qui donnent envie de rester et de revenir.', stack: 'REACT / NEXT.JS / TYPESCRIPT', icon: Code },
  { title: 'Backend & API', description: 'La logique, les données et les connexions qui font fonctionner une application de bout en bout.', stack: 'SPRING BOOT / .NET / NODE.JS', icon: Stack },
  { title: 'Applications mobiles', description: 'Des expériences pensées pour le creux de la main, avec React Native et Expo.', stack: 'REACT NATIVE / EXPO / ANDROID', icon: DeviceMobile },
  { title: 'Données & cloud', description: 'Structurer les données et explorer les architectures qui accompagnent l’évolution des projets.', stack: 'POSTGRESQL / MONGODB / DOCKER', icon: Database },
];

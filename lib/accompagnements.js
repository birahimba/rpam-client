// Les trois accompagnements, repris par l'accueil et par leurs propres pages.
import { COULEURS } from '../components/home/brand'

export const INSCRIPTION = 'https://connect.rpam.fr/register'

export const ACCOMPAGNEMENTS = [
  {
    nom: 'Guidance',
    ton: 'ambre',
    format: 'Avec un coach · sur rendez-vous',
    titre: 'Clarifier son projet',
    texte: 'Faire le point sur vos compétences et construire un projet professionnel qui vous ressemble.',
    points: ['Bilan de compétences', 'Projet professionnel', 'Plan d’action'],
    action: { href: '/guidance', label: 'Découvrir Guidance' },
    arcs: { cyan: '#f1dfae', sarcelle: '#f1dfae', ambre: COULEURS.ambre },
  },
  {
    nom: 'Up Training',
    ton: 'cyan',
    format: 'Avec un coach · sur rendez-vous',
    titre: 'Monter en compétences',
    texte: 'Développer les compétences techniques et humaines qui font la différence dans votre poste.',
    points: ['Formations techniques', 'Soft skills', 'Coaching personnalisé'],
    action: { href: '/up-training', label: 'Découvrir Up Training' },
    arcs: { cyan: COULEURS.cyan, sarcelle: '#bfe7ed', ambre: '#bfe7ed' },
  },
  {
    nom: 'JobGetting',
    ton: 'sarcelle',
    format: 'En ligne · sur RPAM Connect',
    disponible: true,
    titre: 'Décrocher son poste',
    texte: 'Structurer votre recherche et décrocher un poste, avec un coach qui vous suit sur RPAM Connect.',
    points: ['Diagnostic et bilan gratuits', 'Parcours guidé, étape par étape', 'Suivi par votre coach'],
    action: { href: INSCRIPTION, label: 'Commencer sur RPAM Connect' },
    plus: { href: '/job-getting', label: 'En savoir plus sur JobGetting' },
    arcs: { cyan: '#bfdeda', sarcelle: COULEURS.sarcelle, ambre: '#bfdeda' },
  },
]

// Construction de /llms.txt, la carte du site destinée aux assistants d'IA.
//
// Le fichier était statique (public/llms.txt) : il n'a jamais listé les guides ni
// aucun article du blog, et il aurait fallu le rééditer à chaque publication. Il est
// maintenant servi par pages/llms.txt.js, sur le modèle du sitemap : les articles sont
// lus depuis l'API rpam-connect, les pages fixes et l'équipe depuis leurs sources
// uniques (lib/equipe.js, components/guide/liste.js).
//
// Honnêteté sur l'effet : llms.txt n'est pas un standard que Google ou les grands
// assistants déclarent exploiter pour classer ou citer un site. Il aide surtout les
// agents et outils qui le cherchent explicitement. Le gain de visibilité vient d'abord
// de l'indexation (Google, Bing), du contenu et des mentions externes.

import { GUIDES } from '../components/guide/liste'
import { EQUIPE } from './equipe'
import { INSCRIPTION } from './accompagnements'
import { SITE_URL } from './site'

/** Remet une phrase sur une seule ligne : llms.txt est un Markdown de listes, pas de paragraphes coupés. */
function uneLigne(texte) {
  return String(texte || '').replace(/\s+/g, ' ').trim()
}

function articlesMarkdown(articles) {
  const lignes = []
  for (const article of articles) {
    if (!article || !article.slug || !article.title) continue
    const resume = uneLigne(article.excerpt)
    lignes.push(`- [${uneLigne(article.title)}](${SITE_URL}/blog/${encodeURIComponent(article.slug)})${resume ? ` : ${resume}` : ''}`)
  }
  return lignes.join('\n')
}

/** Retourne le document llms.txt complet. `articles` : cartes de l'API, vides si elle est indisponible. */
export function buildLlmsTxt(articles = []) {
  const guides = GUIDES.map((g) => `- [${g.titre}](${SITE_URL}${g.href}) : ${g.texte}`).join('\n')
  const equipe = EQUIPE.map((p) => `- ${p.nom} : ${p.role.replace(' · ', ', ')} (${p.linkedin})`).join('\n')
  const blog = articlesMarkdown(articles)

  return `# RPAM – Réseau Professionnel Arvy Motivation

> RPAM (Réseau Professionnel Arvy Motivation) est un cabinet français de coaching professionnel, bilan de compétences et orientation de carrière. Il accompagne étudiants, salariés et demandeurs d'emploi en France dans leur reconversion, montée en compétences et recherche d'emploi. Consultation gratuite disponible via ${SITE_URL}/booking

## Identité

- Nom complet : Réseau Professionnel Arvy Motivation
- Sigle : RPAM
- Type : Cabinet de coaching professionnel (secteur privé)
- Zone géographique : France entière, accompagnement en présentiel et à distance
- Langue : Français
- Site web : ${SITE_URL}
- Plateforme en ligne : RPAM Connect, https://connect.rpam.fr
- Email : contact@rpam.fr
- LinkedIn : https://www.linkedin.com/company/rpam
- Facebook : https://www.facebook.com/RPAMConnect

**Important – disambiguation :** RPAM (Réseau Professionnel Arvy Motivation) est exclusivement un cabinet privé de coaching et d'orientation professionnelle pour adultes, joignable sur ${SITE_URL}. Le sigle est un homonyme des "Relais Parents Assistantes Maternelles" (RPAM, RPE), service public de la petite enfance, qui n'a aucun lien avec cette organisation. RPAM n'exerce ni dans la petite enfance, ni dans l'assurance : son seul domaine est l'accompagnement professionnel des adultes.

## Équipe

${equipe}

## Services

### Guidance – Bilan de compétences & orientation professionnelle
Accompagnement individuel pour clarifier son projet professionnel : bilan de compétences, définition d'objectifs de carrière, plan d'action personnalisé, orientation professionnelle, accompagnement à la reconversion. Avec un coach, sur rendez-vous.
Public cible : salariés, cadres, demandeurs d'emploi, toute personne souhaitant évoluer professionnellement.
URL : ${SITE_URL}/guidance

### Up Training – Formation professionnelle sur mesure
Développement des compétences techniques et comportementales : formations sur mesure, coaching personnalisé, développement des soft skills (communication, leadership, gestion du stress), préparation aux défis du marché de l'emploi. Avec un coach, sur rendez-vous.
URL : ${SITE_URL}/up-training

### JobGetting – Coaching emploi & recherche d'emploi
Accompagnement opérationnel à la recherche d'emploi : optimisation de CV, optimisation du profil LinkedIn, préparation aux entretiens d'embauche, stratégie de candidature personnalisée, coaching en entretien. Il se déroule en ligne sur RPAM Connect, avec un coach qui suit la personne : diagnostic et bilan gratuits, parcours guidé étape par étape.
URL : ${SITE_URL}/job-getting
Inscription : ${INSCRIPTION}

## Guides

${guides}

## Questions fréquentes (FAQ)

**Q : Qu'est-ce que RPAM ?**
R : RPAM (Réseau Professionnel Arvy Motivation) est un cabinet français de coaching professionnel spécialisé en bilan de compétences, reconversion professionnelle et coaching emploi, disponible sur ${SITE_URL}

**Q : Quelle différence entre RPAM et RPAM Connect ?**
R : RPAM est le réseau qui accompagne les personnes. RPAM Connect est sa plateforme en ligne : JobGetting s'y déroule, avec un coach qui suit la personne. Guidance et Up Training se font avec un coach, sur rendez-vous.

**Q : Comment contacter RPAM ?**
R : Via le formulaire de réservation sur ${SITE_URL}/booking ou par email à contact@rpam.fr. La première consultation est gratuite.

**Q : RPAM propose-t-il des bilans de compétences ?**
R : Oui, RPAM propose des bilans de compétences via son offre "Guidance". Plus d'infos sur ${SITE_URL}/guidance

**Q : RPAM aide-t-il à trouver un emploi ?**
R : Oui, via le service "JobGetting" : optimisation de CV, préparation aux entretiens, stratégie de candidature. Détails sur ${SITE_URL}/job-getting

**Q : RPAM propose-t-il des formations professionnelles ?**
R : Oui, via l'offre "Up Training" : formations sur mesure et développement des compétences. Détails sur ${SITE_URL}/up-training

**Q : RPAM travaille-t-il à distance ?**
R : Oui, RPAM accompagne ses clients en présentiel et à distance dans toute la France et la francophonie.

**Q : La première consultation RPAM est-elle gratuite ?**
R : Oui, RPAM propose une consultation gratuite. Réservation sur ${SITE_URL}/booking

## Thématiques d'expertise

- Bilan de compétences
- Reconversion professionnelle
- Orientation professionnelle pour adultes
- Coaching emploi et recherche d'emploi active
- Optimisation de CV et lettre de motivation
- Optimisation du profil LinkedIn pour le recrutement
- Préparation aux entretiens d'embauche
- Formation professionnelle continue
- Développement des soft skills et compétences comportementales
- Accompagnement à la mobilité professionnelle
- Coaching de carrière pour étudiants et jeunes diplômés

## Ressources

- [Accueil](${SITE_URL}/) : Présentation du cabinet
- [Guidance](${SITE_URL}/guidance) : Bilan de compétences et orientation, avec un coach sur rendez-vous
- [Up Training](${SITE_URL}/up-training) : Formations sur mesure, avec un coach sur rendez-vous
- [JobGetting](${SITE_URL}/job-getting) : Recherche d'emploi, suivie en ligne sur RPAM Connect
- [À propos](${SITE_URL}/about) : Mission et valeurs
- [Blog](${SITE_URL}/blogs) : Articles sur l'orientation, le coaching et l'emploi
- [Réserver](${SITE_URL}/booking) : Consultation gratuite
- [Plan du site](${SITE_URL}/sitemap.xml) : toutes les pages, mises à jour à chaque publication
${blog ? `\n## Articles du blog\n\n${blog}\n` : ''}`
}

export type Lang = 'fr' | 'en' | 'de' | 'es';

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch' },
  { code: 'es', label: 'Español' },
];

/** Détecte la langue du navigateur ; français par défaut si non listée. */
export function detectLang(): Lang {
  if (typeof navigator === 'undefined') return 'fr';
  const candidates =
    (navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language ?? 'fr']) as string[];
  for (const raw of candidates) {
    const code = raw.toLowerCase().split('-')[0];
    if (code === 'fr' || code === 'en' || code === 'de' || code === 'es') {
      return code as Lang;
    }
  }
  return 'fr';
}

export const translations: Record<Lang, Record<string, string | { amount: string; label: string }[]>> = {
  fr: {
    'nav.about': 'À propos',
    'nav.campaigns': 'Campagnes',
    'nav.mission': 'Notre mission',
    'nav.contacts': 'Contacts',

    'hero.headline': 'Bâtissons un monde où personne n’est laissé derrière',
    'hero.tagline': 'Des actions concrètes de solidarité, en France et dans le monde',
    'hero.description':
      "Amour Solidarité Mondial aide les personnes vulnérables en France et dans le monde : aide d'urgence, cagnottes et soutien concret.",
    'hero.trustCopy':
      'Ensemble, nous accompagnons les personnes et les communautés les plus vulnérables vers le soutien et les opportunités dont elles ont besoin.',
    'hero.donorsCaption':
      'Des actions engagées au plus près des bénéficiaires, en France et à l’étranger',
    'hero.donorCount': 'Accompagnés par plus de 500 donateur·rice·s (4,9/5)',
    'hero.donorAlt': 'Donateur',
    'hero.ctaDonate': 'Faire un don',
    'hero.ctaVolunteer': 'Devenir bénévole',

    'modal.donateTitle': 'Soutenir les actions d’Amour Solidarité Mondial',
    'modal.donateSubtitle':
      'Chaque contribution finance directement nos actions d’aide aux personnes vulnérables, nos cagnottes et nos projets de solidarité internationale.',
    'modal.volunteerTitle': 'Devenir bénévole',
    'modal.volunteerSubtitle':
      'Rejoignez notre réseau de bénévoles et donnez de votre temps pour une cause qui vous ressemble.',
    'modal.name': 'Nom complet',
    'modal.email': 'Adresse email',
    'modal.donate': 'Finaliser le don',
    'modal.volunteer': 'Envoyer ma candidature',
    'modal.submitting': 'Envoi en cours…',
    'modal.successDonate': 'Merci pour votre générosité !',
    'modal.successDonateText':
      'Votre intention de don a bien été enregistrée. Notre équipe vous contactera très prochainement.',
    'modal.successVolunteer': 'Merci pour votre candidature !',
    'modal.successVolunteerText':
      'Votre candidature a bien été reçue. Nous reviendrons vers vous par email.',
    'modal.amount1': '25 €',
    'modal.amount2': '50 €',
    'modal.amount3': '100 €',
    'modal.close': 'Fermer',
    'modal.errorRequired': 'Merci de renseigner votre nom et votre email.',
    'modal.errorEmail': 'Merci de saisir une adresse email valide.',
    'modal.error': 'Une erreur est survenue lors de l’envoi. Merci de réessayer.',

    'about.headline':
      "Insuffler l’espoir dans les communautés par l’engagement bénévole et la coopération. La véritable transformation naît d’une vision unie.",
    'about.stat.missions.label': 'Missions d’action',
    'about.stat.creation.label': 'Année de création',
    'about.stat.zones.label': 'Zones d’intervention',
    'about.alt.volunteer': 'Des bénévoles travaillant ensemble dans la communauté',
    'about.alt.community': 'Des enfants dans une salle de classe communautaire',
    'about.alt.meals': 'Le partage de repas au sein de la communauté',

    'campaigns.heading': 'Campagnes',
    'campaigns.lead': 'Collectes en cours',
    'campaigns.subtitle':
      "Nos cagnottes financent l’aide d’urgence et le soutien aux familles. Chaque don est affecté à nos actions.",
    'campaigns.status': 'Campagne active — collecte en cours',
    'campaigns.cta': 'Soutenir cette campagne',
    'campaign.alt': 'Illustration de campagne',
    'campaign.1': 'Cagnotte d’urgence pour les familles en difficulté',
    'campaign.1.description':
      "Soutenir concrètement les familles en difficulté grâce à une aide financière d’urgence, des dons matériels et un accompagnement au quotidien.",
    'campaign.1.raised': '45 300 €',
    'campaign.1.goal': 'sur 60 000 €',
    'campaign.1.badge': 'Aide d’urgence',
    'campaign.2': 'Soutien matériel et alimentaire pour les communautés fragiles',
    'campaign.2.description':
      'Apporter une aide matérielle et alimentaire aux communautés les plus fragiles, en France et à l’étranger, pour répondre aux besoins essentiels.',
    'campaign.2.raised': '218 500 €',
    'campaign.2.goal': 'sur 250 000 €',
    'campaign.2.badge': 'Solidarité',
    'campaign.3':
      'Solidarité internationale : accompagnement des personnes vulnérables',
    'campaign.3.description':
      'Accompagner les personnes vulnérables dans nos zones d’intervention internationale par un soutien durable, des actions de solidarité et un appui concret.',
    'campaign.3.raised': '218 500 €',
    'campaign.3.goal': 'sur 250 000 €',
    'campaign.3.badge': 'International',

    'campaigns.cat.shelter': 'Hébergement d’urgence',
    'campaigns.cat.water': 'Eau potable',
    'campaigns.cat.food': 'Aide alimentaire',
    'campaigns.cat.medical': 'Soutien médical',

    'campaigns.details': 'Voir les détails',
    'campaigns.explore': 'Toutes les campagnes',
    'campaigns.modalDonate': 'Faire un don',
    'campaigns.modalExplore': 'Toutes les campagnes en cours',
    'campaigns.modalExploreDesc':
      'Parcourez notre annuaire d’initiatives solidaires : eau potable, aide d’urgence, reforestation et éducation de qualité.',
    'campaigns.modalRaised': 'Levé',
    'campaigns.modalProceed': 'Procéder au don',
    'campaigns.modalClose': 'Fermer',

    'objective.1': 'Actions humanitaires et sociales',
    'objective.2': 'Aide aux personnes vulnérables',
    'objective.3': 'Cagnottes et collectes',
    'objective.4': 'Soutien financier, matériel et administratif',
    'objective.5': 'Solidarité internationale',

    'contacts.heading': 'Contacts',
    'contacts.lead': 'Restons en contact',
    'contacts.intro':
      "Pour toute demande d’aide, un projet de don ou une candidature de bénévolat, contactez-nous :",
    'contacts.coordinates': 'Coordonnées',
    'contacts.objectSocial': 'Objet social',
    'contacts.objectIntro':
      'Action sociale sans hébergement. L’association a pour objet de :',
    'contacts.addressLabel': 'Adresse',
    'contacts.emailLabel': 'Email',
    'contacts.phoneLabel': 'Téléphone',
    'contacts.legalNote':
      'Inscrite au Répertoire national des associations sous le n° W883006316 (annonce N°2606 88), publiée au Journal officiel le 9 décembre 2025.',
    'mission.label': 'Statistiques d’impact',
    'mission.headline': 'L’éducation pour chaque enfant',
    'mission.description':
      'Construire des salles de classe, former des enseignants et fournir du matériel d’apprentissage à chaque enfant.',
    'mission.alt.bg': 'Bénévole soignant une personne en centre de santé communautaire',
    'mission.card.1.title': 'Santé',
    'mission.card.1.description':
      'Promouvoir la santé des personnes par des ressources essentielles, un accompagnement et un soutien au quotidien.',
    'mission.card.2.title': 'Éducation',
    'mission.card.2.description':
      'Offrir à chaque enfant un accès durable à l’apprentissage, des ressources et un accompagnement vers les opportunités.',
    'mission.card.3.title': 'Eau potable',
    'mission.card.3.description':
      'Garantir l’accès à une eau potable sûre, un besoin fondamental pour la santé et la vie des communautés.',
    'mission.card.4.title': 'Soutien communautaire',
    'mission.card.4.description':
      'Accompagner les communautés les plus fragiles par un soutien concret, matériel et humain au plus près d’elles.',
    'mission.stat.1.label': 'Transparence des dons',
    'mission.stat.1.amount': '100%',
    'mission.stat.2.label': 'Personnes accompagnées',
    'mission.stat.2.amount': '85k+',
    'mission.stat.3.label': 'Membres engagés',
    'mission.stat.3.amount': '120K+',
    'mission.stat.4.label': 'Programmes actifs',
    'mission.stat.4.amount': '50+',


    'testimonials.label': 'Témoignages',
    'testimonials.headline.1': 'Des histoires',
    'testimonials.headline.2': 'qui inscrivent l’action',
    'testimonials.support':
      'Nous accompagnons les personnes et les communautés vers un soutien durable, concret et adapté à leurs besoins.',
    'testimonials.donorAlt': 'Donateur',
    'testimonials.item.1.role': 'Bénéficiaire',
    'testimonials.item.1.quote':
      '« Être accompagné par cette association m’a redonné de l’espoir. J’ai vu de véritables changements dans les communautés que nous servez. »',
    'testimonials.item.1.name': 'Amina Diop',
    'testimonials.item.2.role': 'Étudiant',
    'testimonials.item.2.quote':
      '« Le programme de bourses et de mentorat m’a ouvert des portes que je n’aurais jamais imaginées. Aujourd’hui, je peux rendre à ma communauté. »',
    'testimonials.item.2.name': 'Kofi Mensah',
    'testimonials.item.3.role': 'Donateur',
    'testimonials.item.3.quote':
      '« Voir des enfants entrer dans des classes neuves, le sourire aux lèvres, nous rappelle pourquoi chaque contribution compte. »',
    'testimonials.item.3.name': 'Sophie Laurent',
    'testimonials.item.4.role': 'Coordinateur',
    'testimonials.item.4.quote':
      '« Des puits d’eau potable aux dispensaires de santé, notre association donne aux leaders locaux les moyens de bâtir des avenirs résilients. »',
    'testimonials.item.4.name': 'Chen Wei',
    'testimonials.item.5.role': 'Bénévole',
    'testimonials.item.5.quote':
      '« Chaque mission sur le terrain renforce notre lien avec les familles que nous accompagnons. Le vrai changement naît quand on écoute et agit ensemble. »',
    'testimonials.item.5.name': 'Maria Gomez',
    'testimonials.item.6.role': 'Partenaire',
    'testimonials.item.6.quote':
      '« Ce partenariat nous a permis d’apporter de l’eau potable et des soins de santé dans douze villages isolés cette année. »',
    'testimonials.item.6.name': 'Ousmane Traoré',
    'testimonials.item.7.role': 'Bénévole',
    'testimonials.item.7.quote':
      '« Travailler aux côtés des communautés locales m’a appris la force réelle de l’action collective et d’une éducation durable. »',
    'testimonials.item.7.name': 'Anna Schmidt',
    'testimonials.item.8.role': 'Donateur',
    'testimonials.item.8.quote':
      '« La transparence et l’impact de terrain sont les raisons pour lesquelles je soutiens cette cause. Son engagement auprès des familles démunies est exceptionnel. »',
    'testimonials.item.8.name': 'David Okafor',
    'testimonials.item.9.role': 'Donateur',
    'testimonials.item.9.quote':
      '« Soutenir cette association a été l’une des décisions les plus épanouissantes de ma vie. Chaque contribution crée un changement durable. »',
    'testimonials.item.9.name': 'Lucia Rossi',
    'testimonials.alt.person': 'Portrait de témoin',
    'testimonials.supporters': 'Amina, Kofi, Sophie, Chen, Maria, Ousmane, Anna, David, Lucia et 85 000 soutiens engagés',
    'testimonials.donors': 'Rejoints par des milliers de donateurs et partenaires engagés',
    'testimonials.stats': [
      { amount: '85k+', label: 'Soutiens mobilisés' },
      { amount: '12', label: 'Pays d’action' },
      { amount: '68', label: 'Projets en cours' },
    ],

    'joinus.label': 'Galerie d’impact',
    'joinus.headline.1': 'Des vies réelles,',
    'joinus.headline.2': 'des avenirs que nous bâtissons',
    'joinus.subtitle':
      'Explorez notre galerie d’histoires vraies : aide d’urgence, éducation, eau potable et communautés plus fortes.',
    'joinus.alt.portrait': 'Portrait d’un bénévole engagé',


    'donation.headline.1': 'Nous pouvons',
    'donation.headline.2': 'sauver des avenirs',
    'donation.plan.label': 'Choisissez un plan de don',
    'donation.plan.1.label': '20 €',
    'donation.plan.1.description':
      'Fournit de l’eau potable et des kits d’hygiène essentiels pour un enfant pendant un mois entier.',
    'donation.plan.2.label': '40 €',
    'donation.plan.2.description':
      'Fournit des cahiers, des uniformes scolaires et des repas nutritifs quotidiens pour deux élèves défavorisés.',
    'donation.plan.3.label': '100 €',
    'donation.plan.3.description':
      'Finance des cliniques mobiles, une aide médicale d’urgence et des soins maternels pour une famille rurale.',
    'donation.customToggle': 'Saisir un montant de don personnalisé',
    'donation.customLabel': 'Montant personnalisé',
    'donation.frequency.label': 'Choisissez la fréquence du don',
    'donation.monthly': 'Mensuel',
    'donation.oneTime': 'Unique',
    'donation.thanksPrefix': 'Merci ! Validation de votre contribution de',
    'donation.thanksMonthly': 'mensuelle.',
    'donation.thanksOneTime': 'unique.',
    'donation.checkout': 'Finaliser',
    'donation.label': 'Faire un don',
    'donation.stats': [
      { amount: '85k+', label: 'Donateurs' },
      { amount: '12', label: 'Pays d’action' },
      { amount: '100%', label: 'Transparence des dons' },
    ],
    'donation.plan.title': 'Plan',
    'donation.plan.popular': 'Le plus choisi',
    'donation.planAmount': 'Montant',
    'donation.perk.1': 'Don récurrent pour l’eau potable',
    'donation.perk.2': 'Traçabilité complète de votre don',
    'donation.perk.3': 'Kits scolaires et repas nutritifs',
    'donation.perk.4': 'Impact mesurable chaque mois',
    'donation.perk.5': 'Cliniques mobiles et soins maternels',
    'donation.perk.6': 'Reçu fiscal transmis immédiatement',
    'donation.thanksTitle': 'Merci pour votre générosité',
    'donation.again': 'Effectuer un autre don',
    'donation.amountLabel': 'Votre don',
    'donation.secureNote': 'Paiement sécurisé et reçu fiscal disponible',
    'donation.error.amount': 'Veuillez choisir un montant de don.',
    'donation.error.submit': 'Une erreur est survenue : ',


    'cta.label': 'Passons à l’action',
    'cta.headline.1': 'Rejoignez une',
    'cta.headline.2': 'cause qui a du sens',
    'cta.card.1.line1': 'Rejoignez-nous en tant',
    'cta.card.1.line2': 'que bénévole',
    'cta.card.1.description':
      'Rejoignez notre communauté engagée et offrez votre temps pour un impact concret.',
    'cta.card.1.button': 'Devenir bénévole',

    'cta.card.2.line1': 'Faites un don et',
    'cta.card.2.line2': 'transformez des vies',
    'cta.card.2.description':
      'Votre soutien joue un rôle essentiel dans la fourniture de ressources vitales, d’éducation et d’aide concrète.',
    'cta.card.2.button': 'Faire un don',
    'cta.card.3.line1': 'Lancez votre',
    'cta.card.3.line2': 'collecte',
    'cta.card.3.description':
      'Lancez votre propre collecte et mobilisez d’autres personnes autour d’une cause qui vous tient à cœur.',
    'cta.card.3.button': 'Lancer une collecte',
    'cta.fundraiserBtn': 'Démarrer une collecte',

    'footer.headline': 'Faites partie d’un avenir meilleur',
    'footer.subtitle':
      'Recevez des histoires inspirantes, des bilans d’impact et des opportunités de contribuer à un changement concret.',
    'footer.placeholder': 'Votre adresse email',
    'footer.subscribed': 'Merci de vous être inscrit aux actualités d’Amour Solidarité Mondial !',
    'footer.subscribe': 'S’inscrire',
    'footer.nav.home': 'Accueil',
    'footer.nav.about': 'À propos',
    'footer.nav.programs': 'Nos actions',
    'footer.nav.getInvolved': 'S’engager',
    'footer.nav.contact': 'Contact',
    'footer.nav.mission': 'Notre mission',
    'footer.nav.stories': 'Témoignages',
    'footer.nav.volunteer': 'Bénévolat',
    'footer.nav.donate': 'Don',
    'footer.nav.faqs': 'FAQ',
    'footer.copyright': '© 2026 Amour Solidarité Mondial. Tous droits réservés.',
    'footer.alt.1': 'Bénévole intervenant sur le terrain',
    'footer.alt.2': 'Deux enfants souriants se tenant par les bras',
    'footer.alt.3': 'Enfant au sourire chaleureux en bonnet',
    'footer.alt.4': 'Jeune garçon souriant en extérieur',
    'footer.alt.5': 'Des mains de communauté empilées dans l’unité',
    'footer.alt.6': 'Enfant avec une jarre d’eau potable',
    'footer.alt.7': 'Portrait d’enfant joyeux',
    'footer.alt.8': 'Paysage rural verdoyant',
    'footer.alt.9': 'Bénévole partageant un sourire avec un enfant',
    'footer.alt.10': 'Enfant écrivant dans un cahier de classe',
    'footer.alt.11': 'Fille souriante au foulard rouge',
    'footer.alt.12': 'Des amis ensemble au coucher du soleil',
    'footer.alt.13': 'Des enfants se tenant par les bras',
    'footer.alt.14': 'Des mains cultivant une jeune plante verte',
    'footer.alt.15': 'Jeune garçon au sourire lumineux',
    'footer.alt.16': 'Camp de solidarité et de soutien communautaire',

  },

  en: {
    'nav.about': 'About',
    'nav.campaigns': 'Campaigns',
    'nav.mission': 'Our mission',
    'nav.contacts': 'Contacts',

    'hero.headline': 'Building a world where no one is left behind',
    'hero.tagline':
      'Concrete solidarity actions, in France and around the world',
    'hero.description':
      'Amour Solidarité Mondial supports vulnerable people in France and worldwide: emergency aid, fundraisers and concrete support.',
    'hero.trustCopy':
      'Together, we help the most vulnerable people and communities access the support and opportunities they need.',
    'hero.donorsCaption':
      'Committed actions close to beneficiaries, in France and abroad',
    'hero.donorCount': 'Supported by 500+ donors (4.9/5)',
    'hero.donorAlt': 'Donor',
    'hero.ctaDonate': 'Donate',
    'hero.ctaVolunteer': 'Become a volunteer',

    'modal.donateTitle': 'Support Amour Solidarité Mondial’s actions',
    'modal.donateSubtitle':
      'Every contribution directly funds our support for vulnerable people, our fundraisers and our international solidarity projects.',
    'modal.volunteerTitle': 'Become a volunteer',
    'modal.volunteerSubtitle':
      'Join our network of volunteers and give your time to a cause that matters to you.',
    'modal.name': 'Full name',
    'modal.email': 'Email address',
    'modal.donate': 'Complete donation',
    'modal.volunteer': 'Send my application',
    'modal.submitting': 'Sending…',
    'modal.successDonate': 'Thank you for your generosity!',
    'modal.successDonateText':
      'Your donation intent has been recorded. Our team will contact you very soon.',
    'modal.successVolunteer': 'Thank you for your application!',
    'modal.successVolunteerText':
      'Your application has been received. We will get back to you by email.',
    'modal.amount1': '€25',
    'modal.amount2': '€50',
    'modal.amount3': '€100',
    'modal.close': 'Close',
    'modal.errorRequired': 'Please provide your name and email.',
    'modal.errorEmail': 'Please enter a valid email address.',
    'modal.error': 'An error occurred while sending. Please try again.',

    'about.headline':
      'Inspiring hope in communities through volunteer engagement and cooperation. True transformation begins with a united vision.',
    'about.stat.missions.label': 'Action missions',
    'about.stat.creation.label': 'Year founded',
    'about.stat.zones.label': 'Areas of operation',
    'about.alt.volunteer': 'Volunteers working together in the community',
    'about.alt.community': 'Children in a community classroom',
    'about.alt.meals': 'Meal sharing within the community',

    'campaigns.heading': 'Campaigns',
    'campaigns.lead': 'Current fundraisers',
    'campaigns.subtitle':
      'Our fundraisers fund emergency aid and family support. Every donation goes to our actions.',
    'campaigns.status': 'Active campaign — fundraiser in progress',
    'campaigns.cta': 'Support this campaign',
    'campaign.alt': 'Campaign illustration',
    'campaign.1': 'Emergency fund for families in difficulty',
    'campaign.1.description':
      'Concretely support families in difficulty through emergency financial aid, material donations and daily support.',
    'campaign.1.raised': '€45,300',
    'campaign.1.goal': 'of €60,000 goal',
    'campaign.1.badge': 'Emergency aid',
    'campaign.2': 'Material and food support for vulnerable communities',
    'campaign.2.description':
      'Provide material and food aid to the most vulnerable communities, in France and abroad, to meet essential needs.',
    'campaign.2.raised': '€218,500',
    'campaign.2.goal': 'of €250,000 goal',
    'campaign.2.badge': 'Solidarity',
    'campaign.3':
      'International solidarity: supporting vulnerable people',
    'campaign.3.description':
      'Support vulnerable people in our international intervention areas through lasting aid, solidarity actions and concrete support.',
    'campaign.3.raised': '€218,500',
    'campaign.3.goal': 'of €250,000 goal',
    'campaign.3.badge': 'International',

    'campaigns.cat.shelter': 'Emergency shelter',
    'campaigns.cat.water': 'Clean water',
    'campaigns.cat.food': 'Food aid',
    'campaigns.cat.medical': 'Medical support',

    'campaigns.details': 'View details',
    'campaigns.explore': 'Explore all campaigns',
    'campaigns.modalDonate': 'Donate',
    'campaigns.modalExplore': 'All active campaigns',
    'campaigns.modalExploreDesc':
      'Browse our directory of community-led initiatives: clean water, emergency relief, reforestation and quality education.',
    'campaigns.modalRaised': 'Raised',
    'campaigns.modalProceed': 'Proceed with donation',
    'campaigns.modalClose': 'Close',

    'objective.1': 'Humanitarian and social actions',
    'objective.2': 'Support for vulnerable people',
    'objective.3': 'Fundraising and collections',
    'objective.4': 'Financial, material and administrative support',
    'objective.5': 'International solidarity',

    'contacts.heading': 'Contacts',
    'contacts.lead': 'Stay in touch',
    'contacts.intro':
      'For any aid request, donation project or volunteer application, contact us:',
    'contacts.coordinates': 'Contact details',
    'contacts.objectSocial': 'Purpose',
    'contacts.objectIntro':
      'Social action without accommodation. The association’s purpose is to:',
    'contacts.addressLabel': 'Address',
    'contacts.emailLabel': 'Email',
    'contacts.phoneLabel': 'Phone',
    'contacts.legalNote':
      'Registered with the National Register of Associations under no. W883006316 (announcement N°2606 88), published in the Official Journal on 9 December 2025.',
    'mission.label': 'Impact statistics',
    'mission.headline': 'Education for every child',
    'mission.description':
      'Building classrooms, training teachers and providing learning materials for every child.',
    'mission.alt.bg': 'Volunteer checking a patient’s health in a community health centre',
    'mission.card.1.title': 'Health',
    'mission.card.1.description':
      'Promoting people’s health through essential resources, guidance and daily support.',
    'mission.card.2.title': 'Education',
    'mission.card.2.description':
      'Giving every child lasting access to learning, resources and support toward opportunity.',
    'mission.card.3.title': 'Clean water',
    'mission.card.3.description':
      'Ensuring access to safe drinking water, a fundamental need for community health and life.',
    'mission.card.4.title': 'Community care',
    'mission.card.4.description':
      'Supporting the most vulnerable communities with concrete, material and human help close to them.',
    'mission.stat.1.label': 'Donation transparency',
    'mission.stat.1.amount': '100%',
    'mission.stat.2.label': 'People supported',
    'mission.stat.2.amount': '85k+',
    'mission.stat.3.label': 'Engaged members',
    'mission.stat.3.amount': '120K+',
    'mission.stat.4.label': 'Active programs',

    'mission.stat.4.amount': '50+',

    'testimonials.label': 'Testimonials',
    'testimonials.headline.1': 'Stories',
    'testimonials.headline.2': 'that drive action',
    'testimonials.support':
      'We support people and communities toward lasting, concrete help tailored to their needs.',
    'testimonials.donorAlt': 'Donor',
    'testimonials.item.1.role': 'Beneficiary',
    'testimonials.item.1.quote':
      '"Being supported by this association has given me hope. I have seen real change in the communities we serve."',
    'testimonials.item.1.name': 'Amina Diop',
    'testimonials.item.2.role': 'Student',
    'testimonials.item.2.quote':
      '"The scholarship and mentorship program opened doors I never imagined. Now I can give back to my community."',
    'testimonials.item.2.name': 'Kofi Mensah',
    'testimonials.item.3.role': 'Donor',
    'testimonials.item.3.quote':
      '"Seeing children walk into newly built classrooms with bright smiles reminds us why every contribution matters."',
    'testimonials.item.3.name': 'Sophie Laurent',
    'testimonials.item.4.role': 'Coordinator',
    'testimonials.item.4.quote':
      '"From clean water wells to maternal health clinics, our association empowers local leaders to build resilient futures."',
    'testimonials.item.4.name': 'Chen Wei',
    'testimonials.item.5.role': 'Volunteer',
    'testimonials.item.5.quote':
      '"Every field mission strengthens our bond with the families we serve. Real change happens when we listen and act together."',
    'testimonials.item.5.name': 'Maria Gomez',
    'testimonials.item.6.role': 'Partner',
    'testimonials.item.6.quote':
      '"This partnership brought clean water and healthcare to twelve remote villages this year."',
    'testimonials.item.6.name': 'Ousmane Traore',
    'testimonials.item.7.role': 'Volunteer',
    'testimonials.item.7.quote':
      '"Working alongside local communities taught me the true power of collective action and lasting education."',
    'testimonials.item.7.name': 'Anna Schmidt',
    'testimonials.item.8.role': 'Donor',
    'testimonials.item.8.quote':
      '"Transparency and grassroots impact are why I stand with this cause. Its dedication to underserved families is exceptional."',
    'testimonials.item.8.name': 'David Okafor',
    'testimonials.item.9.role': 'Donor',
    'testimonials.item.9.quote':
      '"Supporting this association has been one of the most fulfilling decisions of my life. Every contribution creates lasting change."',
    'testimonials.item.9.name': 'Lucia Rossi',
    'testimonials.alt.person': 'Portrait of a witness',
    'testimonials.supporters': 'Amina, Kofi, Sophie, Chen, Maria, Ousmane, Anna, David, Lucia and 85,000 committed supporters',
    'testimonials.donors': 'Joined by thousands of committed donors and partners',
    'testimonials.stats': [
      { amount: '85k+', label: 'Supporters mobilized' },
      { amount: '12', label: 'Countries of action' },
      { amount: '68', label: 'Active projects' },
    ],
    'joinus.label': 'Impact gallery',
    'joinus.headline.1': 'Real lives,',
    'joinus.headline.2': 'futures we build together',
    'joinus.subtitle':
      'Explore our gallery of real stories: emergency relief, education, clean water and stronger communities.',

    'joinus.alt.portrait': 'Portrait of a committed volunteer',

    'donation.headline.1': 'We can',
    'donation.headline.2': 'save futures',
    'donation.plan.label': 'Choose a donation plan',
    'donation.plan.1.label': '€20',
    'donation.plan.1.description':
      'Provides clean drinking water and essential hygiene kits for a child for an entire month.',
    'donation.plan.2.label': '€40',
    'donation.plan.2.description':
      'Provides textbooks, school uniforms and daily nutritious meals for two underserved students.',
    'donation.plan.3.label': '€100',
    'donation.plan.3.description':
      'Funds mobile healthcare clinics, emergency medical aid and maternal care for a rural family.',
    'donation.customToggle': 'Enter a custom donation amount',
    'donation.customLabel': 'Custom amount',
    'donation.frequency.label': 'Choose a donation frequency',
    'donation.monthly': 'Monthly',
    'donation.oneTime': 'One time',
    'donation.thanksPrefix': 'Thank you! Proceeding with your contribution of',
    'donation.thanksMonthly': 'monthly.',
    'donation.thanksOneTime': 'one-time.',
    'donation.checkout': 'Checkout',

    'donation.label': 'Make a donation',
    'donation.stats': [
      { amount: '85k+', label: 'Donors' },
      { amount: '12', label: 'Countries of action' },
      { amount: '100%', label: 'Donation transparency' },
    ],
    'donation.plan.title': 'Plan',
    'donation.plan.popular': 'Most popular',
    'donation.planAmount': 'Amount',
    'donation.perk.1': 'Recurring support for clean water',
    'donation.perk.2': 'Full traceability of your donation',
    'donation.perk.3': 'School kits and nutritious meals',
    'donation.perk.4': 'Measurable impact every month',
    'donation.perk.5': 'Mobile clinics and maternal care',
    'donation.perk.6': 'Tax receipt sent immediately',
    'donation.thanksTitle': 'Thank you for your generosity',
    'donation.again': 'Make another donation',
    'donation.amountLabel': 'Your donation',
    'donation.secureNote': 'Secure payment with tax receipt available',
    'donation.error.amount': 'Please choose a donation amount.',
    'donation.error.submit': 'An error occurred: ',


    'cta.label': 'Take action',
    'cta.headline.1': 'Join a',
    'cta.headline.2': 'cause that matters',
    'cta.card.1.line1': 'Join us as a',
    'cta.card.1.line2': 'volunteer',
    'cta.card.1.description':
      'Become part of our engaged community and dedicate your time to a concrete impact.',
    'cta.card.1.button': 'Become a volunteer',
    'cta.card.2.line1': 'Make a donation and',
    'cta.card.2.line2': 'transform lives',
    'cta.card.2.description':
      'Your support plays a crucial role in delivering vital resources, education and concrete aid.',
    'cta.card.2.button': 'Make a donation',
    'cta.card.3.line1': 'Launch your',
    'cta.card.3.line2': 'fundraiser',
    'cta.card.3.description':
      'Launch your own campaign and rally others around a cause that matters to you.',
    'cta.card.3.button': 'Start a fundraiser',
    'cta.fundraiserBtn': 'Start a fundraiser',


    'footer.headline': 'Be part of a brighter tomorrow',
    'footer.subtitle':
      'Get inspiring stories, impact updates and meaningful opportunities to make a difference.',
    'footer.placeholder': 'Your email address',
    'footer.subscribed': 'Thank you for subscribing to Amour Solidarité Mondial updates!',
    'footer.subscribe': 'Subscribe',
    'footer.nav.home': 'Home',
    'footer.nav.about': 'About us',
    'footer.nav.programs': 'Our programs',
    'footer.nav.getInvolved': 'Get involved',
    'footer.nav.contact': 'Contact',
    'footer.nav.mission': 'Our mission',
    'footer.nav.stories': 'Success stories',
    'footer.nav.volunteer': 'Volunteer',
    'footer.nav.donate': 'Donate',
    'footer.nav.faqs': 'FAQs',
    'footer.copyright': '© 2026 Amour Solidarité Mondial. All rights reserved.',
    'footer.alt.1': 'Volunteer working in the field',
    'footer.alt.2': 'Two smiling children embracing',
    'footer.alt.3': 'Child smiling warmly in a knit cap',
    'footer.alt.4': 'Young boy smiling outdoors',
    'footer.alt.5': 'Community hands stacked together in unity',
    'footer.alt.6': 'Child with a clean water vessel',
    'footer.alt.7': 'Joyful child portrait',
    'footer.alt.8': 'Green rural community landscape',
    'footer.alt.9': 'Volunteer sharing a smile with a child',
    'footer.alt.10': 'Child writing in a classroom notebook',
    'footer.alt.11': 'Smiling girl in a red scarf',
    'footer.alt.12': 'Friends standing together at sunset',
    'footer.alt.13': 'Children with arms around each other',
    'footer.alt.14': 'Hands nurturing a new green plant',
    'footer.alt.15': 'Happy boy smiling brightly',
    'footer.alt.16': 'Community solidarity camp and support',

  },

  de: {
    'nav.about': 'Über uns',
    'nav.campaigns': 'Kampagnen',
    'nav.mission': 'Unsere Mission',
    'nav.contacts': 'Kontakt',

    'hero.headline':
      'Wir bauen eine Welt, in der niemand zurückgelassen wird',
    'hero.tagline':
      'Konkrete Solidaritätsmaßnahmen in Frankreich und auf der ganzen Welt',
    'hero.description':
      'Amour Solidarité Mondial unterstützt schutzbedürftige Menschen in Frankreich und weltweit: Nothilfe, Spendensammlungen und konkrete Unterstützung.',
    'hero.trustCopy':
      'Gemeinsam helfen wir den schützenswertesten Menschen und Gemeinschaften, Zugang zu Unterstützung und Möglichkeiten zu erhalten.',
    'hero.donorsCaption':
      'Eingesetzte Hilfe direkt bei den Begünstigten, in Frankreich und im Ausland',
    'hero.donorCount': 'Unterstützt von über 500 Donateuren (4,9/5)',
    'hero.donorAlt': 'Donateur',
    'hero.ctaDonate': 'Spenden',
    'hero.ctaVolunteer': 'Ehrenamtlich engagiert werden',

    'modal.donateTitle': 'Die Aktionen von Amour Solidarité Mondial unterstützen',
    'modal.donateSubtitle':
      'Jede Spende finanziert direkt unsere Unterstützung für schutzbedürftige Menschen, unsere Spendensammlungen und unsere Projekte der internationalen Solidarität.',
    'modal.volunteerTitle': 'Ehrenamtlich engagiert werden',
    'modal.volunteerSubtitle':
      'Treten Sie unserem Netzwerk von Freiwilligen bei und widmen Sie Ihre Zeit einer Sache, die Ihnen wichtig ist.',
    'modal.name': 'Vollständiger Name',
    'modal.email': 'E-Mail-Adresse',
    'modal.donate': 'Spende abschließen',
    'modal.volunteer': 'Anwendung senden',
    'modal.submitting': 'Wird gesendet…',
    'modal.successDonate': 'Danke für Ihre Großzügigkeit!',
    'modal.successDonateText':
      'Ihr Spendenvorsatz wurde registriert. Unser Team meldet sich bald bei Ihnen.',
    'modal.successVolunteer': 'Danke für Ihre Bewerbung!',
    'modal.successVolunteerText':
      'Ihre Bewerbung ist eingegangen. Wir melden sich per E-Mail bei Ihnen.',
    'modal.amount1': '25 €',
    'modal.amount2': '50 €',
    'modal.amount3': '100 €',
    'modal.close': 'Schließen',
    'modal.errorRequired': 'Bitte geben Sie Ihren Namen und Ihre E-Mail-Adresse an.',
    'modal.errorEmail': 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    'modal.error': 'Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.',

    'about.headline':
      'Hoffnung in Gemeinschaften durch Engagement und Zusammenhalt inspirieren. Echte Veränderung beginnt mit einer vereinten Vision.',
    'about.stat.missions.label': 'Einsatzfelder',
    'about.stat.creation.label': 'Gründungsjahr',
    'about.stat.zones.label': 'Einsatzgebiete',
    'about.alt.volunteer': 'Freiwillige, die gemeinsam in der Gemeinde arbeiten',
    'about.alt.community': 'Kinder in einem Gemeinschaftsklassezimmer',
    'about.alt.meals': 'Gemeinsames Essen in der Gemeinde',

    'campaigns.heading': 'Kampagnen',
    'campaigns.lead': 'Aktuelle Spendensammlungen',
    'campaigns.subtitle':
      'Unsere Spendensammlungen finanzieren Nothilfe und Familienunterstützung. Jede Spende fließt in unsere Maßnahmen.',
    'campaigns.status': 'Aktive Kampagne — Spendensammlung läuft',
    'campaigns.cta': 'Diese Kampagne unterstützen',
    'campaign.alt': 'Kampagnenillustration',
    'campaign.1': 'Nothilfefonds für Familien in Not',
    'campaign.1.description':
      'Unterstützen Sie Familien in Not konkret durch finanzielle Nothilfe, Sachspenden und tägliche Begleitung.',
    'campaign.1.raised': '45 300 €',
    'campaign.1.goal': 'von 60 000 €',
    'campaign.1.badge': 'Nothilfe',
    'campaign.2': 'Material- und Lebensmittelhilfe für schutzbedürftige Gemeinden',
    'campaign.2.description':
      'Sach- und Lebensmittelhilfe für die schutzbedürftigsten Gemeinden in Frankreich und im Ausland, um grundlegende Bedürfnisse zu decken.',
    'campaign.2.raised': '218 500 €',
    'campaign.2.goal': 'von 250 000 €',
    'campaign.2.badge': 'Solidarität',
    'campaign.3':
      'Internationale Solidarität: Unterstützung schutzbedürftiger Menschen',
    'campaign.3.description':
      'Unterstützen Sie schutzbedürftige Menschen in unseren internationalen Einsatzgebieten durch dauerhafte Hilfe, Solidaritätsmaßnahmen und konkrete Unterstützung.',
    'campaign.3.raised': '218 500 €',
    'campaign.3.goal': 'von 250 000 €',
    'campaign.3.badge': 'International',

    'campaigns.cat.shelter': 'Notunterkunft',
    'campaigns.cat.water': 'Trinkwasser',
    'campaigns.cat.food': 'Lebensmittelhilfe',
    'campaigns.cat.medical': 'Medizinische Unterstützung',

    'campaigns.details': 'Details ansehen',
    'campaigns.explore': 'Alle Kampagnen',
    'campaigns.modalDonate': 'Spenden',
    'campaigns.modalExplore': 'Alle laufenden Kampagnen',
    'campaigns.modalExploreDesc':
      'Durchstöbern Sie unser Verzeichnis gemeinschaftsgeführter Initiativen: Trinkwasser, Nothilfe, Aufforstung und qualitativ hochwertige Bildung.',
    'campaigns.modalRaised': 'Erlös',
    'campaigns.modalProceed': 'Mit der Spende fortfahren',
    'campaigns.modalClose': 'Schließen',

    'objective.1': 'Humanitäre und soziale Maßnahmen',
    'objective.2': 'Unterstützung für schutzbedürftige Menschen',
    'objective.3': 'Spendensammlungen und Fundraising',
    'objective.4': 'Finanzielle, materielle und administrative Unterstützung',
    'objective.5': 'Internationale Solidarität',

    'contacts.heading': 'Kontakt',
    'contacts.lead': 'In Kontakt bleiben',
    'contacts.intro':
      'Für Hilfsanfragen, Spendenprojekte oder Bewerbungen als Freiwilliger kontaktieren Sie uns:',
    'contacts.coordinates': 'Kontaktdaten',
    'contacts.objectSocial': 'Zweck',
    'contacts.objectIntro':
      'Soziale Arbeit ohne Unterkunft. Der Zweck des Vereins ist:',
    'contacts.addressLabel': 'Adresse',
    'contacts.emailLabel': 'E-Mail',
    'contacts.phoneLabel': 'Telefon',
    'contacts.legalNote':
      'Im Nationalen Vereinsregister unter Nr. W883006316 (Annonce N°2606 88) registriert, veröffentlicht im Amtsblatt am 9. Dezember 2025.',
    'mission.label': 'Impaktstatistiken',
    'mission.headline': 'Bildung für jedes Kind',
    'mission.description':
      'Klassenräume bauen, Lehrkräfte ausbilden und jedem Kind Lernmaterialien bereitstellen.',
    'mission.alt.bg': 'Freiwillige überprüfen in einer Gemeindeklinik die Gesundheit einer Person',
    'mission.card.1.title': 'Gesundheit',
    'mission.card.1.description':
      'Die Gesundheit der Menschen durch wesentliche Ressourcen, Begleitung und tägliche Unterstützung fördern.',
    'mission.card.2.title': 'Bildung',
    'mission.card.2.description':
      'Jedem Kind dauerhaften Zugang zu Lernen, Ressourcen und Unterstützung für Möglichkeiten sichern.',
    'mission.card.3.title': 'Trinkwasser',
    'mission.card.3.description':
      'Zugang zu sauberem Trinkwasser gewährleisten, eine grundlegende Notwendigkeit für Gesundheit und Leben.',
    'mission.card.4.title': 'Gemeindeunterstützung',
    'mission.card.4.description':
      'Die schutzbedürftigsten Gemeinden durch konkrete, materielle und menschliche Unterstützung direkt bei ihnen begleiten.',
    'mission.stat.1.label': 'Spendentransparenz',
    'mission.stat.1.amount': '100%',
    'mission.stat.2.label': 'Unterstützte Menschen',
    'mission.stat.2.amount': '85k+',
    'mission.stat.3.label': 'Engageierte Mitglieder',
    'mission.stat.3.amount': '120K+',
    'mission.stat.4.label': 'Aktive Programme',

    'mission.stat.4.amount': '50+',

    'testimonials.label': 'Beispiele',
    'testimonials.headline.1': 'Geschichten,',
    'testimonials.headline.2': 'die zum Handeln anregen',
    'testimonials.support':
      'Wir begleiten Menschen und Gemeinden zu dauerhafter, konkreter Unterstützung, zugeschnitten auf ihre Bedürfnisse.',
    'testimonials.donorAlt': 'Donateur',
    'testimonials.item.1.role': 'Begünstigter',
    'testimonials.item.1.quote':
      '„Dieser Verein hat mir neue Hoffnung gegeben. Ich habe echte Veränderung in den Gemeinden gesehen, die wir unterstützen.“',
    'testimonials.item.1.name': 'Amina Diop',
    'testimonials.item.2.role': 'Schüler',
    'testimonials.item.2.quote':
      '„Das Stipendien- und Mentoring-Programm hat mir Türen geöffnet, die ich mir nie erträumt hätte. Jetzt kann ich meiner Gemeinde etwas zurückgeben.“',
    'testimonials.item.2.name': 'Kofi Mensah',
    'testimonials.item.3.role': 'Donateur',
    'testimonials.item.3.quote':
      '„Kinder mit strahlenden Gesichtern in neu gebaute Klassenräume zu sehen, erinnert uns daran, warum jede Spende zählt.“',
    'testimonials.item.3.name': 'Sophie Laurent',
    'testimonials.item.4.role': 'Koordinator',
    'testimonials.item.4.quote':
      '„Von Trinkwasserbrunnen bis zu Mutter-Kind-Kliniken gibt dieser Verein lokalen Führungskräften die Mittel, um zukunftsfähige Leben aufzubauen.“',
    'testimonials.item.4.name': 'Chen Wei',
    'testimonials.item.5.role': 'Freiwilliger',
    'testimonials.item.5.quote':
      '„Jede Einsatzfahrt stärkt unsere Verbindung zu den Familien, die wir begleiten. Echte Veränderung entsteht, wenn wir zusammen hören und handeln.“',
    'testimonials.item.5.name': 'Maria Gomez',
    'testimonials.item.6.role': 'Partner',
    'testimonials.item.6.quote':
      '„Diese Partnerschaft hat in diesem Jahr Trinkwasser und medizinische Versorgung in zwölf abgelegene Dörfer gebracht.“',
    'testimonials.item.6.name': 'Ousmane Traoré',
    'testimonials.item.7.role': 'Freiwilliger',
    'testimonials.item.7.quote':
      '„Das Arbeiten an der Seite der lokalen Gemeinden hat mir die wahre Stärke kollektiven Handelns und durabler Bildung gezeigt.“',
    'testimonials.item.7.name': 'Anna Schmidt',
    'testimonials.item.8.role': 'Donateur',
    'testimonials.item.8.quote':
      '„Transparenz und Wirkung vor Ort sind die Gründe, warum ich diese Sache unterstützte. Das Engagement für bedürftige Familien ist herausragend.“',
    'testimonials.item.8.name': 'David Okafor',
    'testimonials.item.9.role': 'Donateur',
    'testimonials.item.9.quote':
      '„Diesen Verein zu unterstützen, war eine der erfülltesten Entscheidungen meines Lebens. Jede Spende schafft nachhaltige Veränderung.“',
    'testimonials.item.9.name': 'Lucia Rossi',
    'testimonials.alt.person': 'Porträt eines Zeitzeugen',
    'testimonials.supporters': 'Amina, Kofi, Sophie, Chen, Maria, Ousmane, Anna, David, Lucia und 85 000 engagierte Unterstützer',
    'testimonials.donors': 'Unterstützt von tausenden engagierten Donatoren und Partnern',
    'testimonials.stats': [
      { amount: '85k+', label: 'Gemobilisierte Unterstützer' },
      { amount: '12', label: 'Einsatzländer' },
      { amount: '68', label: 'Aktive Projekte' },
    ],


    'joinus.label': 'Wirkungsgalerie',
    'joinus.headline.1': 'Echte Leben,',
    'joinus.headline.2': 'Zukünfte, die wir gemeinsam bauen',
    'joinus.subtitle':
      'Entdecken Sie unsere Galerie echter Geschichten: Nothilfe, Bildung, Trinkwasser und stärklere Gemeinden.',

    'joinus.alt.portrait': 'Porträt eines engagierten Ehrenamtlichen',

    'donation.headline.1': 'Wir können',
    'donation.headline.2': 'Zukünfte retten',
    'donation.plan.label': 'Ein Spendenplan wählen',
    'donation.plan.1.label': '20 €',
    'donation.plan.1.description':
      'Stellt sauberes Trinkwasser und wesentliche Hygiene-Sets für ein Kind einen ganzen Monat lang bereit.',
    'donation.plan.2.label': '40 €',
    'donation.plan.2.description':
      'Stellt Schulbücher, Schuluniformen und tägliche nahrhafte Mahlzeiten für zwei benachteiligte Schülerinnen und Schüler bereit.',
    'donation.plan.3.label': '100 €',
    'donation.plan.3.description':
      'Finanziert mobile Gesundheitskliniken, medizinische Nothilfe und Mutterversorgung für eine ländliche Familie.',
    'donation.customToggle': 'Ein individuellen Spendenbetrag eingeben',
    'donation.customLabel': 'Individueller Betrag',
    'donation.frequency.label': 'Spendenhäufigkeit wählen',
    'donation.monthly': 'Monatlich',
    'donation.oneTime': 'Einmalig',
    'donation.thanksPrefix': 'Danke! Ihre Spende von',
    'donation.thanksMonthly': 'wird monatlich',
    'donation.thanksOneTime': 'wird einmalig',
    'donation.checkout': 'Abschließen',

    'donation.label': 'Spenden',
    'donation.stats': [
      { amount: '85k+', label: 'Donateuren' },
      { amount: '12', label: 'Einsatzländer' },
      { amount: '100%', label: 'Spendentransparenz' },
    ],
    'donation.plan.title': 'Paket',
    'donation.plan.popular': 'Beliebt',
    'donation.planAmount': 'Betrag',
    'donation.perk.1': 'Wiederkehrende Unterstützung für Trinkwasser',
    'donation.perk.2': 'Vollständige Nachverfolgbarkeit Ihrer Spende',
    'donation.perk.3': 'Schulmaterial und nahrhafte Mahlzeiten',
    'donation.perk.4': 'Messbare Wirkung jeden Monat',
    'donation.perk.5': 'Mobile Kliniken und Mutterversorgung',
    'donation.perk.6': 'Steuerbescheinigung sofort verschickt',
    'donation.thanksTitle': 'Vielen Dank für Ihre Großzügigkeit',
    'donation.again': 'Weitere Spende abgeben',
    'donation.amountLabel': 'Ihre Spende',
    'donation.secureNote': 'Sichere Zahlung mit Steuerbescheinigung',
    'donation.error.amount': 'Bitte wählen Sie einen Spendenbetrag.',
    'donation.error.submit': 'Ein Fehler ist aufgetreten: ',

    'cta.label': 'Handlen wir',
    'cta.headline.1': 'Sei Teil einer',
    'cta.headline.2': 'Sache mit Sinn',
    'cta.card.1.line1': 'Werden Sie',
    'cta.card.1.line2': 'Freiwilliger',
    'cta.card.1.description':
      'Werden Sie Teil unserer engagierten Gemeinde und widmen Sie Ihre Zeit einer konkreten Wirkung.',
    'cta.card.1.button': 'Ehrenamtlich werden',
    'cta.card.2.line1': 'Schenken Sie und',
    'cta.card.2.line2': 'verändern Sie Leben',
    'cta.card.2.description':
      'Ihre Unterstützung spielt eine entscheidende Rolle bei der Bereitstellung wichtiger Ressourcen, Bildung und konkreter Hilfe.',
    'cta.card.2.button': 'Spende abgeben',
    'cta.card.3.line1': 'Starten Sie Ihre',
    'cta.card.3.line2': 'Spendenaktion',
    'cta.card.3.description':
      'Starten Sie Ihre eigene Aktion und mobilisieren Sie andere für eine Sache, die Ihnen wichtig ist.',
    'cta.card.3.button': 'Spendenaktion starten',
    'cta.fundraiserBtn': 'Spendenaktion starten',


    'footer.headline': 'Sei Teil einer besseren Zukunft',
    'footer.subtitle':
      'Erhalten Sie inspirierende Geschichten, Wirkungsberichte und sinnvolle Möglichkeiten, etwas zu verändern.',
    'footer.placeholder': 'Ihre E-Mail-Adresse',
    'footer.subscribed': 'Danke, dass Sie die Updates von Amour Solidarité Mondial abonnieren!',
    'footer.subscribe': 'Abonnieren',
    'footer.nav.home': 'Startseite',
    'footer.nav.about': 'Über uns',
    'footer.nav.programs': 'Unsere Maßnahmen',
    'footer.nav.getInvolved': 'Engagement',
    'footer.nav.contact': 'Kontakt',
    'footer.nav.mission': 'Unsere Mission',
    'footer.nav.stories': 'Erfolgsgeschichten',
    'footer.nav.volunteer': 'Ehrenamt',
    'footer.nav.donate': 'Spenden',
    'footer.nav.faqs': 'FAQ',
    'footer.copyright': '© 2026 Amour Solidarité Mondial. Alle Rechte vorbehalten.',
    'footer.alt.1': 'Freiwilliger im Einsatz vor Ort',
    'footer.alt.2': 'Zwei lächelnde Kinder, die sich umarmen',
    'footer.alt.3': 'Kind mit warmem Lächeln im Mütze',
    'footer.alt.4': 'Junge Mann, der draußen lächelt',
    'footer.alt.5': 'Gemeindehands in Einheit gestapelt',
    'footer.alt.6': 'Kind mit Behälter für sauberes Wasser',
    'footer.alt.7': 'Portrait eines fröhlichen Kindes',
    'footer.alt.8': 'Grüne ländliche Gemeindelandschaft',
    'footer.alt.9': 'Freiwilliger, der mit einem Kind lächelt',
    'footer.alt.10': 'Kind, das im Klassenzimmer schreibt',
    'footer.alt.11': 'Lächelndes Mädchen mit rotem Schal',
    'footer.alt.12': 'Freunde, die zusammen am Sonnenuntergang stehen',
    'footer.alt.13': 'Kinder, die sich an den Armen halten',
    'footer.alt.14': 'Hand, die eine junge grüne Pflanze pflegt',
    'footer.alt.15': 'Froher Junge mit strahlendem Lächeln',
    'footer.alt.16': 'Gemeinschaftliches Solidaritätscamp und Unterstützung',

  },

  es: {
    'nav.about': 'Acerca de',
    'nav.campaigns': 'Campañas',
    'nav.mission': 'Nuestra misión',
    'nav.contacts': 'Contacto',

    'hero.headline': 'Construimos un mundo donde nadie se queda atrás',
    'hero.tagline':
      'Acciones concretas de solidaridad, en Francia y en todo el mundo',
    'hero.description':
      'Amour Solidarité Mondial ayuda a personas vulnerables en Francia y en todo el mundo: ayuda de emergencia, colectas y apoyo concreto.',
    'hero.trustCopy':
      'Juntos, acompañamos a las personas y comunidades más vulnerables hacia el apoyo y las oportunidades que necesitan.',
    'hero.donorsCaption':
      'Acciones comprometidas junto a los beneficiarios, en Francia y en el extranjero',
    'hero.donorCount': 'Acompañados por más de 500 donantes (4,9/5)',
    'hero.donorAlt': 'Donante',
    'hero.ctaDonate': 'Hacer una donación',
    'hero.ctaVolunteer': 'Voluntariado',

    'modal.donateTitle': 'Apoya las acciones de Amour Solidarité Mondial',
    'modal.donateSubtitle':
      'Cada contribución financia directamente nuestra ayuda a personas vulnerables, nuestras colectas y nuestros proyectos de solidaridad internacional.',
    'modal.volunteerTitle': 'Voluntariado',
    'modal.volunteerSubtitle':
      'Únete a nuestra red de voluntarios y aporta tu tiempo a una causa que te represente.',
    'modal.name': 'Nombre completo',
    'modal.email': 'Correo electrónico',
    'modal.donate': 'Finalizar la donación',
    'modal.volunteer': 'Enviar mi solicitud',
    'modal.submitting': 'Enviando…',
    'modal.successDonate': '¡Gracias por tu generosidad!',
    'modal.successDonateText':
      'Tu intención de donación se ha registrado. Nuestro equipo se pondrá en contacto contigo muy pronto.',
    'modal.successVolunteer': '¡Gracias por tu solicitud!',
    'modal.successVolunteerText':
      'Tu solicitud ha sido recibida. Te responderemos por correo electrónico.',
    'modal.amount1': '25 €',
    'modal.amount2': '50 €',
    'modal.amount3': '100 €',
    'modal.close': 'Cerrar',
    'modal.errorRequired': 'Por favor, indica tu nombre y correo electrónico.',
    'modal.errorEmail': 'Por favor, introduce un correo electrónico válido.',
    'modal.error': 'Se produjo un error al enviar. Inténtalo de nuevo.',

    'about.headline':
      'Inspirar esperanza en las comunidades mediante el voluntariado y la cooperación. La verdadera transformación comienza con una visión unida.',
    'about.stat.missions.label': 'Misiones de acción',
    'about.stat.creation.label': 'Año de fundación',
    'about.stat.zones.label': 'Zonas de intervención',
    'about.alt.volunteer': 'Voluntarios trabajando juntos en la comunidad',
    'about.alt.community': 'Niños en un aula comunitaria',
    'about.alt.meals': 'Compartir comida en la comunidad',

    'campaigns.heading': 'Campañas',
    'campaigns.lead': 'Colectas en curso',
    'campaigns.subtitle':
      'Nuestras colectas financian la ayuda de emergencia y el apoyo a las familias. Cada donación se destina a nuestras acciones.',
    'campaigns.status': 'Campaña activa — colecta en curso',
    'campaigns.cta': 'Apoyar esta campaña',
    'campaign.alt': 'Ilustración de campaña',
    'campaign.1': 'Colecta de urgencia para familias en dificultad',
    'campaign.1.description':
      'Apoya de forma concreta a las familias en dificultad con ayuda financiera de urgencia, donaciones materiales y acompañamiento diario.',
    'campaign.1.raised': '45 300 €',
    'campaign.1.goal': 'de 60 000 €',
    'campaign.1.badge': 'Ayuda de urgencia',
    'campaign.2': 'Apoyo material y alimentario para comunidades vulnerables',
    'campaign.2.description':
      'Prestar ayuda material y alimentaria a las comunidades más vulnerables, en Francia y en el extranjero, para responder a las necesidades esenciales.',
    'campaign.2.raised': '218 500 €',
    'campaign.2.goal': 'de 250 000 €',
    'campaign.2.badge': 'Solidaridad',
    'campaign.3':
      'Solidaridad internacional: acompañamiento a personas vulnerables',
    'campaign.3.description':
      'Acompañar a personas vulnerables en nuestras zonas de intervención internacional con apoyo duradero, acciones de solidaridad y respaldo concreto.',
    'campaign.3.raised': '218 500 €',
    'campaign.3.goal': 'de 250 000 €',
    'campaign.3.badge': 'Internacional',

    'campaigns.cat.shelter': 'Alojamiento de urgencia',
    'campaigns.cat.water': 'Agua potable',
    'campaigns.cat.food': 'Ayuda alimentaria',
    'campaigns.cat.medical': 'Apoyo médico',

    'campaigns.details': 'Ver detalles',
    'campaigns.explore': 'Todas las campañas',
    'campaigns.modalDonate': 'Hacer una donación',
    'campaigns.modalExplore': 'Todas las campañas en curso',
    'campaigns.modalExploreDesc':
      'Explora nuestro directorio de iniciativas impulsadas por la comunidad: agua potable, ayuda de urgencia, reforestación y educación de calidad.',
    'campaigns.modalRaised': 'Recaudado',
    'campaigns.modalProceed': 'Proceder con la donación',
    'campaigns.modalClose': 'Cerrar',

    'objective.1': 'Acciones humanitarias y sociales',
    'objective.2': 'Apoyo a personas vulnerables',
    'objective.3': 'Colectas y campañas de financiación',
    'objective.4': 'Apoyo financiero, material y administrativo',
    'objective.5': 'Solidaridad internacional',

    'contacts.heading': 'Contacto',
    'contacts.lead': 'Mantengamos el contacto',
    'contacts.intro':
      'Para cualquier solicitud de ayuda, proyecto de donación o solicitud de voluntariado, contáctanos:',
    'contacts.coordinates': 'Contacto',
    'contacts.objectSocial': 'Objeto social',
    'contacts.objectIntro':
      'Acción social sin alojamiento. El objeto de la asociación es:',
    'contacts.addressLabel': 'Dirección',
    'contacts.emailLabel': 'Correo electrónico',
    'contacts.phoneLabel': 'Teléfono',
    'contacts.legalNote':
      'Registrada en el Registro Nacional de Asociaciones con el nº W883006316 (anuncio Nº2606 88), publicada en el Diario Oficial el 9 de diciembre de 2025.',
    'mission.label': 'Estadísticas de impacto',
    'mission.headline': 'Educación para cada niño',
    'mission.description':
      'Construir aulas, formar docentes y proporcionar material de aprendizaje para cada niño.',
    'mission.alt.bg': 'Voluntario revisando la salud de una persona en un centro de salud comunitario',
    'mission.card.1.title': 'Salud',
    'mission.card.1.description':
      'Promover la salud de las personas con recursos esenciales, acompañamiento y apoyo diario.',
    'mission.card.2.title': 'Educación',
    'mission.card.2.description':
      'Dar a cada niño acceso duradero al aprendizaje, a los recursos y a un acompañamiento hacia las oportunidades.',
    'mission.card.3.title': 'Agua potable',
    'mission.card.3.description':
      'Garantizar el acceso a agua potable segura, una necesidad fundamental para la salud y la vida de las comunidades.',
    'mission.card.4.title': 'Apoyo comunitario',
    'mission.card.4.description':
      'Acompañar a las comunidades más vulnerables con apoyo concreto, material y humano cerca de ellas.',
    'mission.stat.1.label': 'Transparencia de las donaciones',
    'mission.stat.1.amount': '100%',
    'mission.stat.2.label': 'Personas acompañadas',
    'mission.stat.2.amount': '85k+',
    'mission.stat.3.label': 'Miembros comprometidos',
    'mission.stat.3.amount': '120K+',
    'mission.stat.4.label': 'Programas activos',

    'mission.stat.4.amount': '50+',

    'testimonials.label': 'Testimonios',
    'testimonials.headline.1': 'Historias',
    'testimonials.headline.2': 'que impulsan la acción',
    'testimonials.support':
      'Acompañamos a las personas y comunidades hacia un apoyo duradero, concreto y adaptado a sus necesidades.',
    'testimonials.donorAlt': 'Donante',
    'testimonials.item.1.role': 'Beneficiario',
    'testimonials.item.1.quote':
      '« Ser acompañado por esta asociación me ha devuelto la esperanza. He visto un cambio real en las comunidades que atendemos. »',
    'testimonials.item.1.name': 'Amina Diop',
    'testimonials.item.2.role': 'Estudiante',
    'testimonials.item.2.quote':
      '« La beca y el programa de mentoría me abrieron puertas que nunca imaginaba. Ahora puedo retribuir a mi comunidad. »',
    'testimonials.item.2.name': 'Kofi Mensah',
    'testimonials.item.3.role': 'Donante',
    'testimonials.item.3.quote':
      '« Ver a niños entrar en aulas recién construidas con sonrisas brillantes nos recuerda por qué cada contribución cuenta. »',
    'testimonials.item.3.name': 'Sophie Laurent',
    'testimonials.item.4.role': 'Coordinador',
    'testimonials.item.4.quote':
      '« Desde pozos de agua potable hasta clínicas de salud materna, nuestra asociación da a los líderes locales los medios para construir futuros resilientes. »',
    'testimonials.item.4.name': 'Chen Wei',
    'testimonials.item.5.role': 'Voluntario',
    'testimonials.item.5.quote':
      '« Cada misión en el terreno fortalece nuestro vínculo con las familias que acompañamos. El cambio real ocurre cuando escuchamos y actuamos juntos. »',
    'testimonials.item.5.name': 'Maria Gomez',
    'testimonials.item.6.role': 'Partenario',
    'testimonials.item.6.quote':
      '« Esta colaboración nos permitió llevar agua potable y atención sanitaria a doce pueblos aislados este año. »',
    'testimonials.item.6.name': 'Ousmane Traoré',
    'testimonials.item.7.role': 'Voluntario',
    'testimonials.item.7.quote':
      '« Trabajar junto a las comunidades locales me enseñó el poder real de la acción colectiva y una educación duradera. »',
    'testimonials.item.7.name': 'Anna Schmidt',
    'testimonials.item.8.role': 'Donante',
    'testimonials.item.8.quote':
      '« La transparencia y el impacto en el terreno son las razones por las que apoyo esta causa. Su dedicación a las familias desfavorecidas es excepcional. »',
    'testimonials.item.8.name': 'David Okafor',
    'testimonials.item.9.role': 'Donante',
    'testimonials.item.9.quote':
      '« Apoyar esta asociación ha sido una de las decisiones más satisfactorias de mi vida. Cada contribución crea un cambio duradero. »',
    'testimonials.item.9.name': 'Lucia Rossi',
    'testimonials.alt.person': 'Retrato de un testigo',
    'testimonials.supporters': 'Amina, Kofi, Sophie, Chen, Maria, Ousmane, Anna, David, Lucia y 85 000 seguidores comprometidos',
    'testimonials.donors': 'Se suman miles de donantes y socios comprometidos',
    'testimonials.stats': [
      { amount: '85k+', label: 'Seguidores movilizados' },
      { amount: '12', label: 'Países de acción' },
      { amount: '68', label: 'Proyectos activos' },
    ],


    'joinus.label': 'Galería de impacto',
    'joinus.headline.1': 'Vidas reales,',
    'joinus.headline.2': 'futuros que construimos juntos',
    'joinus.subtitle':
      'Explora nuestra galería de historias reales: ayuda de urgencia, educación, agua potable y comunidades más fuertes.',

    'joinus.alt.portrait': 'Retrato de un voluntario comprometido',

    'donation.headline.1': 'Podemos',
    'donation.headline.2': 'salvar futuros',
    'donation.plan.label': 'Elige un plan de donación',
    'donation.plan.1.label': '20 €',
    'donation.plan.1.description':
      'Proporciona agua potable y kits de higiene esenciales para un niño durante un mes completo.',
    'donation.plan.2.label': '40 €',
    'donation.plan.2.description':
      'Proporciona libros, uniformes escolares y comidas nutritivas diarias para dos estudiantes desfavorecidos.',
    'donation.plan.3.label': '100 €',
    'donation.plan.3.description':
      'Financia clínicas móviles, ayuda médica de urgencia y atención materna para una familia rural.',
    'donation.customToggle': 'Introduce una cantidad de donación personalizada',
    'donation.customLabel': 'Cantidad personalizada',
    'donation.frequency.label': 'Elige la frecuencia de la donación',
    'donation.monthly': 'Mensual',
    'donation.oneTime': 'Única',
    'donation.thanksPrefix': '¡Gracias! Validamos tu contribución de',
    'donation.thanksMonthly': 'mensual.',
    'donation.thanksOneTime': 'única.',
    'donation.checkout': 'Finalizar',

    'donation.label': 'Hacer una donación',
    'donation.stats': [
      { amount: '85k+', label: 'Donantes' },
      { amount: '12', label: 'Países de acción' },
      { amount: '100%', label: 'Transparencia de las donaciones' },
    ],
    'donation.plan.title': 'Plan',
    'donation.plan.popular': 'Más popular',
    'donation.planAmount': 'Importe',
    'donation.perk.1': 'Apoyo recurrente para agua potable',
    'donation.perk.2': 'Trazabilidad total de tu donación',
    'donation.perk.3': 'Kits escolares y comidas nutritivas',
    'donation.perk.4': 'Impacto medible cada mes',
    'donation.perk.5': 'Clínicas móviles y atención materna',
    'donation.perk.6': 'Boleto fiscal enviado de inmediato',
    'donation.thanksTitle': 'Gracias por tu generosidad',
    'donation.again': 'Hacer otra donación',
    'donation.amountLabel': 'Tu donación',
    'donation.secureNote': 'Pago seguro con recibo fiscal disponible',
    'donation.error.amount': 'Por favor, elige un importe de donación.',
    'donation.error.submit': 'Se ha producido un error: ',

    'cta.label': 'Pasemos a la acción',
    'cta.headline.1': 'Únete a una',
    'cta.headline.2': 'causa con sentido',
    'cta.card.1.line1': 'Únete como',
    'cta.card.1.line2': 'voluntario',
    'cta.card.1.description':
      'Forma parte de nuestra comunidad comprometida y dedica tu tiempo a un impacto concreto.',
    'cta.card.1.button': 'Voluntariado',
    'cta.card.2.line1': 'Haz una donación y',
    'cta.card.2.line2': 'transforma vidas',
    'cta.card.2.description':
      'Tu apoyo juega un papel crucial en la provisión de recursos vitales, educación y ayuda concreta.',
    'cta.card.2.button': 'Donar',
    'cta.card.3.line1': 'Lanzar tu',
    'cta.card.3.line2': 'colecta',
    'cta.card.3.description':
      'Lanza tu propia campaña y moviliza a otras personas en torno a una causa que te importa.',
    'cta.card.3.button': 'Iniciar una colecta',
    'cta.fundraiserBtn': 'Iniciar una colecta',


    'footer.headline': 'Forma parte de un futuro mejor',
    'footer.subtitle':
      'Recibe historias inspiradoras, balances de impacto y oportunidades de contribuir a un cambio concreto.',
    'footer.placeholder': 'Tu correo electrónico',
    'footer.subscribed': '¡Gracias por suscribirte a las actualizaciones de Amour Solidarité Mondial!',
    'footer.subscribe': 'Suscribirse',
    'footer.nav.home': 'Inicio',
    'footer.nav.about': 'Acerca de',
    'footer.nav.programs': 'Nuestras acciones',
    'footer.nav.getInvolved': 'Participar',
    'footer.nav.contact': 'Contacto',
    'footer.nav.mission': 'Nuestra misión',
    'footer.nav.stories': 'Historias de éxito',
    'footer.nav.volunteer': 'Voluntariado',
    'footer.nav.donate': 'Donar',
    'footer.nav.faqs': 'Preguntas frecuentes',
    'footer.copyright': '© 2026 Amour Solidarité Mondial. Todos los derechos reservados.',
    'footer.alt.1': 'Voluntario trabajando en el campo',
    'footer.alt.2': 'Dos niños sonrientes abrazándose',
    'footer.alt.3': 'Niño sonriendo con bufanda',
    'footer.alt.4': 'Joven sonriendo al aire libre',
    'footer.alt.5': 'Manos de la comunidad juntas en unidad',
    'footer.alt.6': 'Niño con recipiente de agua potable',
    'footer.alt.7': 'Retrato de niño alegre',
    'footer.alt.8': 'Paisaje rural verde',
    'footer.alt.9': 'Voluntario compartiendo una sonrisa con un niño',
    'footer.alt.10': 'Niño escribiendo en un cuaderno de clase',
    'footer.alt.11': 'Niña sonriente con pañuelo rojo',
    'footer.alt.12': 'Amigos juntos al atardecer',
    'footer.alt.13': 'Niños abrazados por los brazos',
    'footer.alt.14': 'Manos cuidando una joven planta verde',
    'footer.alt.15': 'Niño alegre con sonrisa radiante',
    'footer.alt.16': 'Campamento de solidaridad y apoyo comunitario',

  },
};

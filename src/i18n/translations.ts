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

export const translations: Record<Lang, Record<string, string>> = {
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
  },
};

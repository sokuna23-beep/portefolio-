export interface TranslationSchema {
  nav: {
    home: string;
    profile: string;
    services: string;
    projects: string;
    stats: string;
    terminal: string;
    milestones: string;
    contact: string;
    cv: string;
    cvLong: string;
  };
  hero: {
    systemStatus: string;
    creatorTitle: string;
    title: string;
    description: string;
    tags: string[];
    btnTerminal: string;
    btnProjects: string;
    btnCv: string;
    scroller: string;
  };
  profile: {
    tag: string;
    title: string;
    philLabel: string;
    philNo: string;
    philQuote: string;
    philParagraph: string;
    osChoice: string;
    compileEngine: string;
    entRepCode: string;
    osVal: string;
    compileVal: string;
    entRepVal: string;
    embTitle: string;
    embTag: string;
    embDesc: string;
    embLiveStream: string;
    embDmaHandler: string;
    flutterTitle: string;
    flutterTag: string;
    flutterDesc: string;
    flutterInspector: string;
    flutterVsync: string;
    linuxTitle: string;
    linuxTag: string;
    linuxDesc: string;
    entTitle: string;
    entTag: string;
    entDesc: string;
    ideTitle1: string;
    ideDesc1: string;
    ideTitle2: string;
    ideDesc2: string;
    ideTitle3: string;
    ideDesc3: string;
  };
  techStack: {
    tag: string;
    title: string;
    subtitle: string;
    badge: string;
    specLabel: string;
    techKeys: {
      [key: string]: {
        level: string;
        useCase: string;
        specText: string;
      };
    };
  };
  services: {
    tag: string;
    title: string;
    subtitle: string;
    badge: string;
    protocolsLabel: string;
    items: {
      [key: string]: {
        title: string;
        subtitle: string;
        description: string;
        specs: string[];
        metrics: string;
      };
    };
  };
  projects: {
    tag: string;
    title: string;
    allBlueprints: string;
    categories: {
      all: string;
      embedded: string;
      flutter: string;
      cProg: string;
      web: string;
    };
    analysisBtn: string;
    specSheetTitle: string;
    specSheetReg: string;
    specSheetSynopsis: string;
    specSheetCore: string;
    measuredMetric: string;
    tagClassifier: string;
    dismissBtn: string;
    viewCodeBtn: string;
    items: {
      [key: string]: {
        title: string;
        description: string;
        features: string[];
        metrics: string;
      };
    };
  };
  github: {
    tag: string;
    title: string;
    subtitle: string;
    connectBtn: string;
    commits: string;
    streak: string;
    stars: string;
    prMerged: string;
    timelineTab: string;
    languageTab: string;
    lessActive: string;
    moreActive: string;
    recordedIn: string;
    compilerDetails: string;
  };
  terminal: {
    tag: string;
    title: string;
    subtitle: string;
    tabSub: string;
    securedSession: string;
    compilingMsg: string;
    placeholder: string;
    shortcutsLabel: string;
    commands: {
      helpHeader: string;
      aboutTitle: string;
      studyTitle: string;
      skillsTitle: string;
      contactHeader: string;
      systemReportHeader: string;
      systemReportMsg: string;
      gccStart: string;
      gccS1: string;
      gccS2: string;
      gccS3: string;
      gccS4: string;
      gccS5: string;
      gccS6: string;
      gccS7: string;
      gccS8: string;
      gccS9: string;
      gccS10: string;
      gccS11: string;
      gccS12: string;
    };
  };
  experience: {
    tag: string;
    title: string;
    eduTitle: string;
    eduDesc: string;
    eduVerified: string;
    timeline: {
      [key: string]: {
        role: string;
        companyOrOrg: string;
        description: string;
        highlightTags: string[];
      };
    };
  };
  contact: {
    tag: string;
    title: string;
    paragraph: string;
    directMail: string;
    coreBase: string;
    dakarSenegal: string;
    workLoad: string;
    workLoadReady: string;
    copied: string;
    transSecuring: string;
    transSecured: string;
    transSuccessDetail: string;
    sendAltBtn: string;
    submitBtn: string;
    formLabelId: string;
    formLabelMail: string;
    formLabelType: string;
    formLabelMsg: string;
    formTypeRec: string;
    formTypeStart: string;
    formTypeFree: string;
    formTypeOther: string;
    formPlaceholderId: string;
    formPlaceholderMsg: string;
    validationMsg: string;
    logs: {
      log1: string;
      log2: string;
      log3: string;
      log4: string;
      log5: string;
      log6: string;
    };
  };
  resume: {
    A4Warning: string;
    btnCopy: string;
    btnCopying: string;
    btnSave: string;
    cvSubtitle: string;
    trajectoryTitle: string;
    capabilityTitle: string;
    matrixSystem: string;
    matrixApplication: string;
    selectedBlueprintTitle: string;
    academicTitle: string;
    academicFocus: string;
    achievementTitle: string;
    achievementItems: string[];
    skillsTable: {
      cProg: string;
      cProgDetail: string;
      hardwareCpp: string;
      hardwareCppDetail: string;
      compilerOs: string;
      compilerOsDetail: string;
      flutterMobile: string;
      flutterMobileDetail: string;
      fullstackWeb: string;
      fullstackWebDetail: string;
      arch: string;
      archDetail: string;
    };
  };
  footer: {
    verifiedStatus: string;
    locLabel: string;
    backToTop: string;
    copyrightText: string;
  };
}

export const translations: { fr: TranslationSchema; en: TranslationSchema } = {
  fr: {
    nav: {
      home: "Accueil",
      profile: "Profil",
      services: "Services",
      projects: "Projets",
      stats: "Métrique",
      terminal: "Terminal",
      milestones: "Étapes",
      contact: "Contact",
      cv: "CV",
      cvLong: "CURRICULUM VITAE",
    },
    hero: {
      systemStatus: "ARCHITECTURE • REDÉMARRAGE DU SYSTÈME ACCOMPLI",
      creatorTitle: "DÉVELOPPEUR LOGICIEL / CODEUR CRÉATIF",
      title: "Mourtala Gueye",
      description: "Conception et réalisation d'architectures technologiques répondant à des problématiques métier. Synthèse de portails utilisateurs élégants, d'architectures mobiles modernes et de mappages bas niveau performants.",
      tags: ["Code propre", "Solutions SaaS", "Gestion de l'intégrité", "Noyau Linux"],
      btnTerminal: "DÉMARRER LA SIMULATION CLI",
      btnProjects: "VOIR LES PLANS",
      btnCv: "CURRICULUM VITAE",
      scroller: "DÉCRYPTER LES PERSPECTIVES",
    },
    profile: {
      tag: "SCHÉMA INFORMATIQUE",
      title: "Système & Perspective",
      philLabel: "PHILOSOPHIE",
      philNo: "MOD: 771-09",
      philQuote: "« Je conçois la technologie du futur, sans me contenter d'ajouter des couches sur le passé. »",
      philParagraph: "En tant que chercheur en informatique et développeur d'applications, je m'efforce de maîtriser le logiciel depuis la couche silicium jusqu'aux plateformes clients modernes. Je poursuis une rigueur déterministe, des architectures d'exécution stables et une modularité poussée. Mon objectif est de livrer de solides solutions de qualité industrielle associant la logique embarquée aux interfaces et portails web ergonomiques.",
      osChoice: "OS DE PRÉDILECTION",
      compileEngine: "MOTEUR DE COMPILATION",
      entRepCode: "SPÉCIFICATIONS PROPRE",
      osVal: "Linux (Systèmes Arch & Debian)",
      compileVal: "GCC / LLVM Clang toolchains",
      entRepVal: "SaaS, Matériel, Objets Connectés",
      embTitle: "Matériel & Firmware",
      embTag: "C EMBARQUÉ",
      embDesc: "Manipulation directe de registres, gestion d'alignements de mémoire et vecteurs d'interruption. Exploration de microcontrôleurs, multitâches RTOS et bus de communication physiques personnalisés.",
      embLiveStream: "[TÉLÉMÉTRIE MATÉRIELLE LIVE]",
      embDmaHandler: "INTERRUPTION DMA : CONFIGURÉE",
      flutterTitle: "Systèmes Flutter",
      flutterTag: "MULTI-PLATEFORME",
      flutterDesc: "Mise en œuvre d'architectures avec gestionnaires d'état performants (Bloc, Riverpod) et moteurs de rendu à haut rendement. Optimisation d'économie d'énergie et transition fluide des modules natifs.",
      flutterInspector: "// Inspection d'affichage de composants",
      flutterVsync: "SECURED V-SYNC : 120 FPS RÉELS",
      linuxTitle: "Linux & Shell Scripting",
      linuxTag: "SYSTÈME D'EXPLOITATION",
      linuxDesc: "Scripts de terminaux robustes, administration sécurisée de serveurs distants et routages locaux, configuration d'environnements légers et ordonnancement de processus.",
      entTitle: "Concevoir des systèmes à haute performance commerciale.",
      entTag: "ENTREPRENEURIAT",
      entDesc: "Le logiciel exprime sa véritable force commerciale lorsqu'il propulse des opérations concrètes. La synergie entre la maîtrise embarquée et l'ingénierie web me permet de concevoir, d'automatiser et d'accélérer l'avancement de produits fiables, réduisant les charges opérationnelles tout en optimisant la qualité.",
      ideTitle1: "De l'Idée au Lancement",
      ideDesc1: "Prototypage applicatif ultra-rapide et cadrage agile conforme du produit.",
      ideTitle2: "Architecture Autonome",
      ideDesc2: "Prise en charge intégrale : cartes de circuits et points d'accès cloud.",
      ideTitle3: "Performance Commerciale",
      ideDesc3: "Priorité à la sécurité, aux design de pointe et aux gains opérationnels.",
    },
    techStack: {
      tag: "SPÉCIFICATION DE COMPATIBILITÉ",
      title: "Matrices d'Expertise",
      subtitle: "Un ensemble technologique rigoureusement structuré pour fusionner l'efficacité de bas niveau et la clarté élégante du web.",
      badge: "Liaison validée du compilateur",
      specLabel: "[ SPÉCIFICATION TECHNIQUE ]",
      techKeys: {
        'C Programming': {
          level: "Avancé / Natif",
          useCase: "Firmwares bas niveau, émulateurs logiciels & modules noyaux",
          specText: "Registres, pointeurs, structures volatiles, décodages binaires ISA",
        },
        'Flutter & Dart': {
          level: "Professionnel",
          useCase: "Applications multi-plateformes performantes en temps réel",
          specText: "Architecture Bloc encapsulée, gestion de flux complexes, Hive DB",
        },
        'Embedded Linux': {
          level: "Mise au Point",
          useCase: "Ordonnancement système, scripts d'automatisation Bash/Zsh",
          specText: "Gestionnaires de fenêtres configurés, optimisations d'énergie",
        },
        'JavaScript (ES6+)': {
          level: "Professionnel",
          useCase: "Algorithmes clients interactifs, exécutions asynchrones",
          specText: "Gestion réactive de données, micro-frontends asynchrones",
        },
        'HTML5 Semantic': {
          level: "Expertise",
          useCase: "Portails web sémantiques, accessibles et durables",
          specText: "Structures et balises strictes, métadonnées, architectures SEO",
        },
        'CSS3 / Tailwind v4': {
          level: "Expertise",
          useCase: "Mise en page bento réactive, interpolations fluides, micro-interactions",
          specText: "Transitions accélérées matériellement, variables dynamiques CSS",
        },
        'Git Versioning': {
          level: "Avancé",
          useCase: "Suivi atomique des versions de code, intégration continue",
          specText: "Fusions complexes multi-branches, commits d'historique structurés",
        },
        'GitHub Hubs': {
          level: "Avancé",
          useCase: "Gestion sécurisée et déploiement de blueprints en ligne",
          specText: "Actions d'intégration automatisées, contrôle strict de code",
        },
      },
    },
    services: {
      tag: "SOLUTIONS OPÉRATIONNELLES",
      title: "Catalogue de Services",
      subtitle: "Des prestations logicielles pointues et fiables, unissant la technicité embarquée à l'ergonomie applicative.",
      badge: "Architecture Qualifiée de Haut Niveau",
      protocolsLabel: "[ PROTOCOLES & SPÉCIFICATIONS DES FLUX ]",
      items: {
        'emb-firm': {
          title: "Firmware Bas Niveau & Driver Noyau",
          subtitle: "C / C++ • Mappage de Registres • Vecteurs d'Interruption",
          description: "Mise en œuvre de codes d'initialisation matérielle, de gestions de mémoire et de structures d'exécution légères pour hardware complexe.",
          specs: ["Modèles d'accès direct mémoire et adressages régis", "Configuration précise de signaux SPI/I2C temporisés", "Contrôles de transferts DMA et réduction des latences"],
          metrics: "Ordonnancement Déterministe",
        },
        'flutter-client': {
          title: "Ingénierie Applicative Flutter",
          subtitle: "Dart • Flux d'états BLoC • Base de données locale",
          description: "Création d'interfaces mobiles et web multi-plateformes performantes, de bases sécurisées, et de rendus cartographiques lissés.",
          specs: ["Contrôle strict des états et flux unidirectionnels", "Animations d'écrans interpolées et performances de haut niveau", "Gestion résiliente des caches et optimisation d'énergie"],
          metrics: "Fluidité Visuelle 120Hz",
        },
        'react-dashboard': {
          title: "Portail Applicatif Premium",
          subtitle: "React • TypeScript • Tailwind v4 • WebSockets",
          description: "Programmation d'interfaces de supervision nécessitant le traitement réactif de flux de données et d'architectures sémantiques.",
          specs: ["Routage type-safe et gestion avancée de formulaires", "Chiffrement et vérification de requêtes en ligne", "Modulation de composants interactifs hautement performants"],
          metrics: "Lighthouse Optimal",
        },
        'systems-hardening': {
          title: "Systèmes & Sécurité Environnement",
          subtitle: "Linux Embarqué • Automatisations Unix • Ajustements Kernel",
          description: "Compilation, sécurisation et déploiement d'environnements pour infrastructures internes, serveurs isolés et ordinateurs légers.",
          specs: ["Installation de packages renforcés & cloisonnements applicatifs", "Automatisation de routines d'administration système", "Contrôle d'allocation de ressources processeurs"],
          metrics: "Déploiements Debian & Arch",
        },
      },
    },
    projects: {
      tag: "PLANS & CONSTRUCTIONS",
      title: "Réalisations Phares",
      allBlueprints: "Tous les plans",
      categories: {
        all: "Tous les plans",
        embedded: "Embarqué",
        flutter: "Applications Flutter",
        cProg: "Programmation C",
        web: "Plateformes Web",
      },
      analysisBtn: "SPÉCIFICATIONS ARCHITECTURALES",
      specSheetTitle: "FICHE DE SPÉCIFICATIONS : ",
      specSheetReg: "NUMÉRO D'ENREGISTREMENT : BLU-",
      specSheetSynopsis: "01 / DESCRIPTION GÉNÉRALE",
      specSheetCore: "02 / SOLUTIONS TECHNIQUES APPLIQUÉES",
      measuredMetric: "MÉTRIQUE ENREGISTRÉE",
      tagClassifier: "ENVIRONNEMENT CIBLE",
      dismissBtn: "FERMER LA SPÉCIFICATION",
      viewCodeBtn: "OBTENIR LE CONSTRUCTEUR",
      items: {
        'aeroshield': {
          title: "AeroShield IoT Gateway",
          description: "Passerelle embarquée industrielle de traitement de données pour parcs solaires. Exécute un noyau Linux personnalisé avec des drivers C optimisés, acheminant la télémétrie locale de manière sécurisée.",
          features: [
            "Mappage de registres GPIO direct pour des interruptions de capteurs instantanées",
            "Communications bus SPI avec vérification d'erreur CRC accélérée",
            "Gestion persistante de files d'attente sur buffers de mémoire flash circulaire",
            "Authentification et échange de tokens sécurisés avec le concentrateur cloud",
          ],
          metrics: "-40% d'Énergie au repos",
        },
        'dakar-fleet': {
          title: "Client Dakar Transit",
          description: "Application mobile premium de suivi logistique en temps réel développée pour les flottes de transport dakarois. Synchronisation locale, tracé cartographique optimisé et flux d'états robustes.",
          features: [
            "Gestion continue des structures réactives de données via flutter_bloc",
            "Tracé de trajectoires géographiques fluides via interpolations sur canevas",
            "Sauvegarde cryptée et asynchrone des actions sur base locale Hive",
            "Temporisations optimisées limitant la sollicitation batterie en arrière-plan",
          ],
          metrics: "Affichage Stable 120FPS",
        },
        'virtmachine': {
          title: "Émulateur CoreKernel VM",
          description: "Émulateur d'instructions virtuelles 16 bits écrit en ANSI C99. Analyse, traite et exécute les paquets binaires via un jeu d'instructions configuré manuellement.",
          features: [
            "Élaboration d'un jeu de registres virtuelles de traitement bas niveau (32 de cœur)",
            "Découpage et contrôle d'adressage mémoire limitant les fuites inter-segments",
            "Mise en cache isolée sécurisant l'exécution des instructions",
            "Outil intégré d'inspection d'état de registres pas à pas en console",
          ],
          metrics: "< 2.4 Mo en exécution",
        },
        'kalyptus': {
          title: "Portail Kalyptus IoT",
          description: "Console de supervision d'objets connectés et télémétrie d'équipements matériels. Fournit des analyses sous forme de graphiques asynchrones, d'états et d'alertes.",
          features: [
            "Transmission d'états et de données via WebSocket persistant résilient",
            "Mise en page de supervision modulaire personnalisable à la volée",
            "Adaptation et lisibilité multi-appareils, du superviseur de bureau au mobile",
            "Affichage optimisé du canevas graphique supportant d'importants volumes",
          ],
          metrics: "Score Lighthouse 100%",
        },
      },
    },
    github: {
      tag: "SPÉCIFICATIONS DE TÉLÉMÉTRIE DE CODE",
      title: "Activité Globale",
      subtitle: "Suivi en direct des validations de code sur mes dépôts matériels et applicatifs. Maintien d'un rythme de production rigoureux.",
      connectBtn: "REJOINDRE LE PROFIL DISTANT",
      commits: "COMMITS TOTAL",
      streak: "SÉRIE EN COURS",
      stars: "ÉTOILES ENREGISTRÉES",
      prMerged: "DEMANDES INTÉGRÉES",
      timelineTab: "[ CALENDRIER DE CONTRIBUTION ]",
      languageTab: "[RÉPARTITION DU CODE COMPILÉ]",
      lessActive: "Moins actif",
      moreActive: "Très actif",
      recordedIn: "validations enregistrées sur la période.",
      compilerDetails: "Le compilateur quantifie les volumes de langages selon les configurations de cibles. Le standard C bas niveau reste notre base de référence absolue pour les logiques de contrôle direct.",
    },
    terminal: {
      tag: "SIMULATION DE COMPILATION EMBARQUÉE",
      title: "Terminal Interactif",
      subtitle: "Exécutez des routines de compilation et de diagnostic de code directement dans votre navigateur. Utilisez les commandes standard ou nos liens rapides.",
      tabSub: "compulateur_sh : gcc_simulateur",
      securedSession: "SESSION SÉCURISÉE (SH_09Y)",
      compilingMsg: "Compilation du micro-programme en cours dans l'espace isolé, veuillez patienter...",
      placeholder: 'Tapez une commande (ex: "c_run", "skills", "about") ou utilisez les raccourcis...',
      shortcutsLabel: "RACCOURCIS DE TRANSMISSION :",
      commands: {
        helpHeader: "Commandes disponibles sur cette interface sécurisée :",
        aboutTitle: "Structure d'identité de l'opérateur :",
        studyTitle: "Parcours et orientation en cours :",
        skillsTitle: "Résumé des matrices de compétence :",
        contactHeader: "Canaux de communication :",
        systemReportHeader: "  [RAPPORT SYSTÈME] Cœur Réseau Solaire Mourtala",
        systemReportMsg: "Simulation terminée. Code de retour : 0 (Exécution réussie)",
        gccStart: "gcc -O3 -Wall -o core_controller main.c",
        gccS1: "-> Analyse des configurations matérielles matérielles...",
        gccS2: "-> Liaison dynamique aux pilotes statiques (sys_spi.o)... succès.",
        gccS3: "-> Optimisation : déroulage de boucles et alignements de mémoire réussis.",
        gccS4: "-> Fichier core_controller généré (32.4 Ko, somme CRC: 0xF7D8A2).",
        gccS5: "./core_controller --daemon",
        gccS6: "======================================================",
        gccS7: "  [RAPPORT EMBARQUÉ] Gestion Réseau Solaire Mourtala",
        gccS8: "  - Canal d'exécution standard : Démarré sur Cœur #1",
        gccS9: "  - Température de la puce : 34.2 °C (Niveau de sécurité nominal)",
        gccS10: "  - Tension d'alimentation : 14.8V (Origine panneaux solaires)",
        gccS11: "  - Ajustement orientation panneaux : Alignement azimut optimal (24.3°)",
        gccS12: "======================================================",
      },
    },
    experience: {
      tag: "HISTORIQUE D'INGÉNIERIE",
      title: "Parcours Technique",
      eduTitle: "Capacités Techniques Avancées",
      eduDesc: "Investissement technique continu dans le contrôle de la complexité algorithmique et la programmation directe de processeurs.",
      eduVerified: "VÉRIFICATION DU STATUT SCHOLASTIQUE EFFECTUÉE",
      timeline: {
        'logistics-prod': {
          role: "Architecte d'Interface Flutter",
          companyOrOrg: "Prototype Dakar Transit Tech",
          description: "Collaboration au développement fonctionnel de l'application mobile de télémétrie de transport de marchandises. Optimisation du cache, interpolation d'itinéraires et gestion de flux réactifs.",
          highlightTags: ["Flutter", "Bloc", "Base Hive local", "Canevas"],
        },
        'emb-research': {
          role: "Ingénieur Firmware & Microcontrôleur",
          companyOrOrg: "Atelier Académique System-OS",
          description: "Création et test de drivers périphériques STM32 en C pour protocoles SPI/I2C. Programmation d'un ordonnanceur de tâches en temps réel sécurisant la file de données.",
          highlightTags: ["Programmation C99", "Mappage de registres", "Files DMA", "FreeRTOS"],
        },
        'freelance-is': {
          role: "Spécialiste Informatique Indépendant",
          companyOrOrg: "Réseau d'Entrepreneurs Technologiques",
          description: "Mise en œuvre de 5 portails professionnels sécurisés et sémantiques. Développement asynchrone type-safe sous TypeScript, authentification sécurisée et conformité SEO.",
          highlightTags: ["React/TS", "Node.js", "Vite", "Tailwind v4", "Sécurité"],
        },
        'academy-cs': {
          role: "Licence Applications Web, Mobiles & Gaming",
          companyOrOrg: "Université Numérique Cheikh Hamidou Kane (UN-CHK)",
          description: "Formation théorique et appliquée aux structures d'algorithmes complexes, à l'organisation de processeurs et au fonctionnement des noyaux système.",
          highlightTags: ["C/C++", "Administration Linux", "Assembleur", "Structures de données"],
        },
      },
    },
    contact: {
      tag: "HANDSHAKE SÉCURISÉ EN LIGNE",
      title: "Bâtissons Ensemble.",
      paragraph: "Que vous soyez recruteur à la recherche d'un profil informatique solide, fondateur de start-up planifiant le lancement d'un produit innovant, ou investisseur, je suis prêt à concrétiser vos architectures en C, Flutter ou Fullstack.",
      directMail: "CORRESPONDANCE DIRECTE",
      coreBase: "BASE LOGISTIQUE ACTUELLE",
      dakarSenegal: "Dakar, Sénégal",
      workLoad: "CAPACITÉ DE CHARGE",
      workLoadReady: "Disponible pour projets globaux / alternances",
      copied: "Copié",
      transSecuring: "ÉTABLISSEMENT DE LA LIAISON SÉCURISÉE...",
      transSecured: "Transmission Réussie",
      transSuccessDetail: "Votre message a été transmis et sécurisé. Je déchiffrerai vos données et vous répondrai sous 12 heures solaires standards.",
      sendAltBtn: "Envoyer un autre message",
      submitBtn: "ACTIVER LA TRANSMISSION SÉCURISÉE",
      formLabelId: "Votre Identifiant",
      formLabelMail: "Adresse de Retour Mail",
      formLabelType: "Classification de la Liaison",
      formLabelMsg: "Contenu de votre Demande",
      formTypeRec: "Recrutement / Opportunité Professionnelle",
      formTypeStart: "Cadrage de Start-up",
      formTypeFree: "Contrat indépendant",
      formTypeOther: "Requête direct",
      formPlaceholderId: "Ex: Recruteur / Fondateur",
      formPlaceholderMsg: "Détaillez le cadrage de votre projet, vos objectifs, jalons de livraison et délais associés...",
      validationMsg: "Veuillez remplir tous les champs requis afin d'établir la communication.",
      logs: {
        log1: "Liaison SSL établie vers gueye_main_broker...",
        log2: "Chiffrement du paquet de données via AES-256...",
        log3: "Envoi du paquet de message en cours... Réussi.",
        log4: "Résolution DNS MX pour gmourtala22@gmail.com... Réussi.",
        log5: "Négociation de la clé d'échange cryptographique...",
        log6: "Routage achevé. ID de transaction d'état : TX-",
      },
    },
    resume: {
      A4Warning: "STRUCTURE VALIDÉE POUR RECRUTEMENT CONFORME // PRÊT POUR ATS",
      btnCopy: "Copier au format ATS RAW",
      btnCopying: "Porté dans le presse-papiers !",
      btnSave: "Imprimer / Enregistrer PDF",
      cvSubtitle: "Développeur d'Application & ingénieur système",
      trajectoryTitle: "01 / À propos de moi (About Me)",
      capabilityTitle: "02 / Compétences Clés (Skills)",
      matrixSystem: "RÉSOLUTION DE PROBLÈMES & INNOVATION :",
      matrixApplication: "DÉVELOPPEMENT WEB & APPLICATIONS :",
      selectedBlueprintTitle: "03 / Projets Majeurs Intégrés (Experience)",
      academicTitle: "04 / Formation Académique (Education)",
      academicFocus: "Licence en développement d'application web, mobile et gaming. Étudiant à l'Université Numérique Cheikh Hamidou Kane.",
      achievementTitle: "05 / Expérience & Parcours Professionnel (Experience)",
      achievementItems: [
        "Étudiant en informatique avec deux années de formation, spécialisé dans le développement d'applications et la conception de solutions numériques.",
        "Maîtrise des technologies HTML5, CSS3, JavaScript, React, Flutter et C, utilisées pour concevoir et développer des projets web et mobiles.",
        "Entrepreneur passionné par l'innovation, j'applique mes compétences techniques pour transformer des idées en solutions concrètes et à forte valeur ajoutée.",
        "Langues : Français (Langue maternelle), Anglais (Intermédiaire/Avancé)."
      ],
      skillsTable: {
        cProg: "Résolution de Problèmes",
        cProgDetail: "Aptitude à analyser des problématiques complexes, à apprendre rapidement de nouvelles technologies et à concevoir des solutions adaptées aux besoins.",
        hardwareCpp: "Rigueur & Créativité",
        hardwareCppDetail: "Approche orientée résultats combinant rigueur technique, créativité et esprit entrepreneurial.",
        compilerOs: "Compétences Système",
        compilerOsDetail: "Maîtrise bas-niveau (C) et administration Linux / automation de compilateurs.",
        flutterMobile: "Applications Mobiles",
        flutterMobileDetail: "Conception et développement d'interfaces de mobiles réactives avec Flutter et Dart.",
        fullstackWeb: "Architecture Web",
        fullstackWebDetail: "Développement d'applications web modernes avec HTML5, CSS3, JavaScript et React.",
        arch: "Pratiques UX/UI",
        archDetail: "Création d'interfaces intuitives et performantes appliquant les bonnes pratiques d'ergonomie."
      },
    },
    footer: {
      verifiedStatus: "STATUT SYSTÈME : HYPER-CONFORME",
      locLabel: "SITUATION : Dakar (UTC+0)",
      backToTop: "REVENIR EN HAUT",
      copyrightText: "TOUS LES DROITS DE PLANS ENREGISTRÉS SOU CLÉ DE PROTECTION",
    },
  },
  en: {
    nav: {
      home: "Home",
      profile: "Profile",
      services: "Services",
      projects: "Blueprints",
      stats: "Metrics",
      terminal: "Terminal",
      milestones: "Milestones",
      contact: "Contact",
      cv: "CV",
      cvLong: "CURRICULUM VITAE",
    },
    hero: {
      systemStatus: "ARCHITECTURE • SYSTEM REBOOT COMPLETE",
      creatorTitle: "SOFTWARE DEVELOPER / CREATIVE CODER",
      title: "Mourtala Gueye",
      description: "Designing and building technology that solves real-world problems. Synthesizing elegant user portals, modern client architectures, and complex micro-system mappings with maximum performance.",
      tags: ["Clean Code Architecture", "SaaS Tech Integration", "High Integrity", "Embedded Linux Core"],
      btnTerminal: "START SIMULATION CMD",
      btnProjects: "VIEW BLUEPRINTS",
      btnCv: "CURRICULUM VITAE",
      scroller: "DECRYPT PERSPECTIVES",
    },
    profile: {
      tag: "ARCHITECTURAL BLUEPRINT",
      title: "System & Perspective",
      philLabel: "PHILOSOPHY",
      philNo: "MDL: 771-09",
      philQuote: "“I am building technology for the future, not just wrapping layers over the past.”",
      philParagraph: "As a Computer Science researcher and dynamic developer, I strive to master software starting from the silicon layer up to modern multi-platform client applications. I target deterministic systems, solid runtime architectures, and strict modularity. My objective is to deliver robust industrial solutions combining reliable embedded logic with gorgeous responsive interfaces.",
      osChoice: "OS OF CHOICE",
      compileEngine: "COMPILE ENGINE",
      entRepCode: "ENTREPRENEURIAL CODE",
      osVal: "Linux (Arch & Debian systems)",
      compileVal: "GCC / LLVM Clang toolchains",
      entRepVal: "SaaS, Hardware, IoT Devices",
      embTitle: "Hardware & Firmware",
      embTag: "EMBEDDED C",
      embDesc: "Direct register operations, memory mapping alignment, and writing interrupt vectors. Exploring microcontroller microarchitectures, RTOS multitasking, and customized hardware buses.",
      embLiveStream: "[LIVE HARDWARE STREAM]",
      embDmaHandler: "DMA INTERRUPT HANDLER: INJECTED",
      flutterTitle: "Flutter Architectures",
      flutterTag: "CROSS-PLATFORM",
      flutterDesc: "Creating highly performant state managers (Bloc, Riverpod) and pixel-perfect renderers. High focus on package optimization, zero lags, and platform channels bridging down to binary modules.",
      flutterInspector: "// Flutter widget tree inspector",
      flutterVsync: "FPS: 120.0 (V-SYNC SECURED)",
      linuxTitle: "Linux & Shell Power",
      linuxTag: "OPERATING SYSTEM",
      linuxDesc: "Writing custom shell integrations, administering local and remote secure environments, configuring customized window managers, and tuning kernel CPU schedulers for heavy low-latency processes.",
      entTitle: "Designing systems with commercial success in mind.",
      entTag: "ENTREPRENEURSHIP",
      entDesc: "Software is most powerful when it empowers entrepreneurship and makes real-world impact. Combining dynamic tech and embedded system design enables me to design, build, and scale products independently from scratch—minimizing operational costs while maximizing functional output and quality control.",
      ideTitle1: "Ideation to Launch",
      ideDesc1: "Rapid software prototyping and robust product scoping.",
      ideTitle2: "Independent Architecture",
      ideDesc2: "Complete ownership from circuit boards to cloud endpoints.",
      ideTitle3: "Market-Ready Specs",
      ideDesc3: "Strict security, clean designs, and minimal operational overheads.",
    },
    techStack: {
      tag: "TECHNOLOGY SYSTEM METRIC",
      title: "Capability Matrices",
      subtitle: "A carefully cultivated operational technology matrix tailored to synthesize low-level efficiency with modern elegant presentation.",
      badge: "Compiler Matrix Validated",
      specLabel: "[ TECHNICAL SPECIFICATION ]",
      techKeys: {
        'C Programming': {
          level: "Advanced / Native",
          useCase: "Low-latency firmware, custom emulators & kernel modules",
          specText: "Direct pointer manipulations, manual paging, ISA binary decoders",
        },
        'Flutter & Dart': {
          level: "Professional",
          useCase: "Reactive real-time multi-platform mobile apps",
          specText: "Encapsulated Bloc architectures, custom state routers, Hive db storage",
        },
        'Embedded Linux': {
          level: "Advanced Core",
          useCase: "Kernel scheduler tuning, bash/zsh automation, workspace setup",
          specText: "Customized minimal window layouts, CPU schedulers, hardened packages",
        },
        'JavaScript (ES6+)': {
          level: "Professional",
          useCase: "Interactive client features, asynchronous rendering engines",
          specText: "Functional reactive pipelines, performance-optimized micro-frontends",
        },
        'HTML5 Semantic': {
          level: "Expert Mastery",
          useCase: "High-fidelity accessible web document structure",
          specText: "Strict compliance layouts, microformats metadata, SEO-first structures",
        },
        'CSS3 / Tailwind v4': {
          level: "Expert Mastery",
          useCase: "Fluid responsive bento structures, micro-interactions, hardware acceleration",
          specText: "Dynamic CSS properties, hardware-rendered layout triggers, custom shaders",
        },
        'Git Versioning': {
          level: "Advanced Flow",
          useCase: "Atomic commitment architectures, code integration staging paths",
          specText: "Multi-branch staging rebase, clear commit structure control models",
        },
        'GitHub Hubs': {
          level: "Advanced Flow",
          useCase: "Secure remote blueprints repository deployment & review pipelines",
          specText: "Encrypted action flows, automation deploy routines, team pull gates",
        },
      },
    },
    services: {
      tag: "OPERATIONAL SOLUTIONS",
      title: "Services Portfolio",
      subtitle: "Reliable, micro-structured professional solutions built onto clean interfaces. Fusing low-level engineering with elegant web structures.",
      badge: "Architectural Quality Guaranteed",
      protocolsLabel: "[ PARAMETERS & STRICT PROTOCOLS ]",
      items: {
        'emb-firm': {
          title: "Low-Level Firmware & Kernel Driver Optimization",
          subtitle: "C / C++ • Register Mappings • Interrupt Vectors",
          description: "Designing custom board bring-up scripts and low-overhead firmware architectures optimized for high-reliability embedded hardware.",
          specs: ["Direct hardware memory-mapped registers", "Custom SPI/I2C peripheral communication clocks", "Interrupt handler design & zero-latency DMA transfers"],
          metrics: "Deterministic Scheduling",
        },
        'flutter-client': {
          title: "Multi-Platform Flutter Architectures",
          subtitle: "Dart • State Bloc • Local Sync db",
          description: "Crafting responsive mobile engines featuring local-first SQLite/Hive persistence, high-fidelity custom visual rendering, and native platform channel bridges.",
          specs: ["Strict unidirectional dataflows with BLoC patterns", "Fluid custom layout painters rendering at 120Hz V-Sync", "Encrypted local cache pipelines with zero background drain"],
          metrics: "120FPS Native Target",
        },
        'react-dashboard': {
          title: "High-Integrity Responsive Web Portals",
          subtitle: "React • TypeScript • Tailwind v4 • Real-time WebSockets",
          description: "Engineering dashboard interfaces requiring low latency telemetry processing, custom interactive canvas layouts, and absolute device layout fluidity.",
          specs: ["TypeScript-first fully typed API communication", "Zero-layout shift lazy loading architecture patterns", "Active resilient WebSocket auto-reconnect structures"],
          metrics: "100% Core Web Vitals",
        },
        'systems-hardening': {
          title: "System Administration & Environment Hardening",
          subtitle: "Embedded Linux • Shell Automations • Kernel Tuning",
          description: "Administering, packaging, and securing custom Unix/Linux distributions for servers, desktop architectures, and lightweight single-board computers.",
          specs: ["Hardened package installation & sandbox isolation", "Optimized shell pipeline processes & network scripting", "Precise system resource budgeting ensuring zero starvation"],
          metrics: "Arch & Debian Stack",
        },
      },
    },
    projects: {
      tag: "ENGINEERED CONSTRUCTS",
      title: "Selected Blueprints",
      allBlueprints: "All blueprints",
      categories: {
        all: "All blueprints",
        embedded: "Embedded system",
        flutter: "Flutter apps",
        cProg: "C Programming",
        web: "Web platforms",
      },
      analysisBtn: "ANALYSIS & ARCHITECTURE",
      specSheetTitle: "SPEC SHEET: ",
      specSheetReg: "REGISTRATION NO: BLU-",
      specSheetSynopsis: "01 / DISCOVERY SYNOPSIS",
      specSheetCore: "02 / COMPONENT CORE ARCHITECTURE",
      measuredMetric: "MEASURED METRIC",
      tagClassifier: "TAG CLASSIFIER",
      dismissBtn: "DISMISS REFERENCE",
      viewCodeBtn: "DESTRUCTION CODE",
      items: {
        'aeroshield': {
          title: "AeroShield IoT Gateway",
          description: "An industrial embedded gateway for solar array metrics. Runs a tailored Linux kernel with custom optimized C-drivers, driving raw telemetry into local queues securely.",
          features: [
            "Direct GPIO registry mapping for zero-latency sensor interrupts",
            "Hardware-accelerated SPI bus communications with CRC verification",
            "Resilient offline queuing utilizing circular flash memory buffers",
            "Secure token-handshake protocol communicating with cloud brokers",
          ],
          metrics: "-40% Idle Power usage",
        },
        'dakar-fleet': {
          title: "Dakar Transit Client",
          description: "A premium, real-time logistics tracking mobile client built for Senegalese transport fleets. Featuring fully offline synchronization, customizable route renders, and robust state encapsulation.",
          features: [
            "Reactive stream state management utilizing flutter_bloc",
            "Vector-based real-time vehicle route plotting using custom canvas painters",
            "Fast local-first persistence storing frames in encrypted Hive databases",
            "Optimized background telemetry triggers minimizing battery drain on old hardware",
          ],
          metrics: "120FPS steady rendering",
        },
        'virtmachine': {
          title: "CoreKernel Virtual Machine Emulator",
          description: "A bespoke 16-bit virtual machine instruction-set emulator written in ANSI C99. Consumes and decodes compiled binary streams, handling instruction processing manually.",
          features: [
            "Custom lightweight instruction set (isa) consisting of 32 core registers",
            "Custom memory paging alignment preventing cross-segment leaks",
            "Full runtime thread sandboxing guaranteeing isolated program executions",
            "Built-in command-line debugger with step-by-step register inspector",
          ],
          metrics: "< 2.4MB memory payload",
        },
        'kalyptus': {
          title: "Kalyptus IoT Admin Portal",
          description: "A stunning, high-contrast cloud dashboard for complete IoT hardware state management. Highlights real-time telemetry charting, gateway statuses, and security triggers.",
          features: [
            "Real-time metric telemetry utilizing active robust WebSocket conduits",
            "Modular, micro-frontend layout enabling quick dashboard customization",
            "Optimized custom WebGL canvas charts handling 10k metric records smoothly",
            "Full responsive adaptability designed from desktop density down to mobile devices",
          ],
          metrics: "100% Lighthouse Score",
        },
      },
    },
    github: {
      tag: "BLUEPRINT COMMIT TELEMETRY",
      title: "GitHub Sync metrics",
      subtitle: "Live indexed telemetry metrics from my hardware repos and server endpoints. Committing clean structures at every interface abstraction.",
      connectBtn: "CONNECT REPOSITORY PROFILE",
      commits: "TOTAL COMMITS",
      streak: "ACTIVE STREAK",
      stars: "REPOS STARS",
      prMerged: "PULL REQUESTS",
      timelineTab: "[ CONTRIBUTION TIMELINE ]",
      languageTab: "[ COMPILED LANGUAGE SHARE ]",
      lessActive: "Less active",
      moreActive: "More active",
      recordedIn: "commits recorded in final quadrant.",
      compilerDetails: "Compiler and compiler target breakdown calculated automatically by repository language tagging matrices. Standard low-level C remains the absolute performance baseline for nested controller logic.",
    },
    terminal: {
      tag: "INTEGRATED SIMULATOR CHIP",
      title: "Diagnostic Compiler",
      subtitle: "Experience low-level compilations directly inside your browser. Type commands into the mock Linux terminal or click the rapid shortcut actions below to test how I compile technology for the future.",
      tabSub: "gueye_sh: gcc_simulator",
      securedSession: "SESSION SECURED (SH_09Y)",
      compilingMsg: "Compiling micro-C program into sandbox runtime space, please wait...",
      placeholder: 'Type a command (e.g. "c_run", "skills", "about") or click below...',
      shortcutsLabel: "RAPID HANDSHAKE NODES:",
      commands: {
        helpHeader: "Available commands on this secure system interface:",
        aboutTitle: "PROFILE MATRIX DECRYPTION:",
        studyTitle: "Current study vectors:",
        skillsTitle: "SYSTEM LEVEL CAPABILITY ANALYSIS:",
        contactHeader: "ESTABLISHING SECURE PROTOCOLS FOR HANDSHAKE:",
        systemReportHeader: "  [SYSTEM REPORT] Mourtala Embedded Solar Array Core",
        systemReportMsg: "C Simulation terminated with status: 0 (Strict Execution Success)",
        gccStart: "gcc -O3 -Wall -o core_controller main.c",
        gccS1: "-> Reading hardware configuration tables...",
        gccS2: "-> Linking dynamically to core static drivers (sys_spi.o)... success.",
        gccS3: "-> Optimization phase: loop unrolling and strict memory page alignments completed.",
        gccS4: "-> core_controller binary generated successfully (32.4 KB, checksum: 0xF7D8A2).",
        gccS5: "./core_controller --daemon",
        gccS6: "══════════════════════════════════════════════════════",
        gccS7: "  [SYSTEM REPORT] Mourtala Embedded Solar Array Core",
        gccS8: "  - Main Controller thread: Spun on Core Thread #1",
        gccS9: "  - Temperature core: 34.2 °C (Safe bounds maintained)",
        gccS10: "  - Power input diagnostics: 14.8V from Microarray",
        gccS11: "  - Dynamic Tilt actuator azimuth: adjust optimal pitch (24.3°)",
        gccS12: "══════════════════════════════════════════════════════",
      },
    },
    experience: {
      tag: "HISTORY METRIC",
      title: "System Milestones",
      eduTitle: "Advanced Technical Capacities",
      eduDesc: "Continuous educational investment in strict algorithm efficiency bounds and direct hardware assembly.",
      eduVerified: "STATUS: VERIFIED SCHOLASTIC CODE INJECTED",
      timeline: {
        'logistics-prod': {
          role: "Lead Flutter UI Architect",
          companyOrOrg: "Dakar Transit Tech Init",
          description: "Collaborating in the core architecture design of a modern real-time transit telemetry applet for West African freight sectors. Integrated local-first caching, customized coordinate interpolation, and strict stream error boundary encapsulation.",
          highlightTags: ["Flutter", "Bloc", "Hive Local Cache", "Dynamic Plotting"],
        },
        'emb-research': {
          role: "Microchip & Firmware Prototyper",
          companyOrOrg: "Academic Embedded OS Workshop",
          description: "Engineered robust microcontroller drivers for SPI/I2C communication protocols. Modified a small real-time scheduler, allocating task queues cleanly and preventing memory starvation under intensive input spikes.",
          highlightTags: ["C99 Programming", "Register Mapping", "DMA Queues", "FreeRTOS"],
        },
        'freelance-is': {
          role: "Independent Fullstack Specialist",
          companyOrOrg: "Global Tech Entrepreneurs Network",
          description: "Delivered five premium SaaS responsive dashboards and cross-platform mobile portals. Engineered with high-fidelity structures, clean TypeScript interfaces, secure token handshakes, and strict SEO compliance.",
          highlightTags: ["React/TS", "Node.js", "Vite", "Tailwind v4", "Token Auth"],
        },
        'academy-cs': {
          role: "B.Sc. in Web, Mobile & Gaming Applications",
          companyOrOrg: "Cheikh Hamidou Kane Digital University (UN-CHK)",
          description: "Rigorous theoretical training in advanced algorithmic complexity, CPU architectures, compiler designs, and system networking parameters.",
          highlightTags: ["C/C++ Core", "Linux OS Administration", "Assembly", "Data Structures"],
        },
      },
    },
    contact: {
      tag: "SECURE TRANSMISSION HANDSHAKE",
      title: "Let's Build.",
      paragraph: "Whether you are a recruiter searching for dynamic systems engineering talent, a startup founder building the next big product, or an investor tracking technical minds—I am prepared to architect high-quality C, Flutter, or fullstack solutions.",
      directMail: "DIRECT CORRESPONDENCE",
      coreBase: "CURRENT CORE BASE",
      dakarSenegal: "Dakar, Senegal",
      workLoad: "WORK LOAD CAPACITY",
      workLoadReady: "Ready for Global Projects / Internships",
      copied: "Copied",
      transSecuring: "ENCODING PIPELINE...",
      transSecured: "Transmission Secured",
      transSuccessDetail: "Your pipeline handshake has been processed. I will decrypt and read your metrics within 12 standard solar hours.",
      sendAltBtn: "Send alternative packet",
      submitBtn: "ENGAGE SECURE TRANSMISSION",
      formLabelId: "Your Identifier",
      formLabelMail: "Return Destination Email",
      formLabelType: "Handshake Classification",
      formLabelMsg: "Message Payload bytes",
      formTypeRec: "Recruitment / Sourcing Partnership",
      formTypeStart: "Startup Collaboration",
      formTypeFree: "Freelance Contract Spec",
      formTypeOther: "Direct Inquiry",
      formPlaceholderId: "E.g. Recruiter Name / Founder",
      formPlaceholderMsg: "Input the core context parameters of your project, target milestones, and timelines...",
      validationMsg: "Please populate all fields in order to submit diagnostic packets safely.",
      logs: {
        log1: "Establishing SSL connection to gueye_main_broker...",
        log2: "Encrypting message packet with 256-bit AES algorithm...",
        log3: "Sending message payload packet... Done.",
        log4: "Resolving DNS MX nodes for gmourtala22@gmail.com... Done.",
        log5: "Securing cryptographic handshake transfer...",
        log6: "Payload routed successfully. Transaction ID: TX-",
      },
    },
    resume: {
      A4Warning: "A4 STANDARDIZED CORE STRUCTURE // PRINT COMPLIANT",
      btnCopy: "Copy Raw Text (ATS)",
      btnCopying: "Copied in ATS Format",
      btnSave: "Print / Save PDF",
      cvSubtitle: "Application Developer & Systems Engineer",
      trajectoryTitle: "01 / About Me",
      capabilityTitle: "02 / Core Skills & Competencies",
      matrixSystem: "PROBLEM SOLVING & INNOVATION:",
      matrixApplication: "WEB & APP DEVELOPMENT:",
      selectedBlueprintTitle: "03 / Selected Technical Blueprints (Projects)",
      academicTitle: "04 / Academic & Research Track (Education)",
      academicFocus: "B.Sc. in Web, Mobile & Gaming Applications Development Candidate. Cheikh Hamidou Kane Digital University (UN-CHK). Focus on algorithmic complexity and system performance.",
      achievementTitle: "05 / Professional Experience & Milestones (Experience)",
      achievementItems: [
        "Computer Science student with two years of hands-on training, specialized in application development and custom digital solutions design.",
        "Proficient in HTML5, CSS3, JavaScript, React, Flutter, and C, designing high-latency mobile and desktop client frontends.",
        "Entrepreneur fueled by high-tech innovation, converting complex ideas into reliable user-centric platforms.",
        "Languages: French (Native), English (Professional Working Proficiency)."
      ],
      skillsTable: {
        cProg: "Problem Solving",
        cProgDetail: "Analyzing complex challenges, fast learning of emerging tech stacks, and building specialized solutions.",
        hardwareCpp: "Creativity & Rigor",
        hardwareCppDetail: "Result-oriented approach fusing technical stability with startup scalability.",
        compilerOs: "System Foundations",
        compilerOsDetail: "Advanced structural C, Linux environments, scripting and memory optimization.",
        flutterMobile: "Flutter Mobile",
        flutterMobileDetail: "Structuring clean stream workflows (Bloc) and indexing offline caches (Hive).",
        fullstackWeb: "Fullstack Web",
        fullstackWebDetail: "Synthesizing dynamic interfaces with HTML5, CSS3, ES6+ React and tailwind designs.",
        arch: "UX/UI Best Practices",
        archDetail: "Creating responsive, smooth, pixel-perfect environments with strict accessibility standards."
      },
    },
    footer: {
      verifiedStatus: "SYSTEM STATUS: 100% OPERATIONAL",
      locLabel: "LOC: Dakar (UTC+0)",
      backToTop: "BACK TO TOP",
      copyrightText: "ALL BLUEPRINTS REGISTERED UNDER SECURE KEY",
    },
  },
};

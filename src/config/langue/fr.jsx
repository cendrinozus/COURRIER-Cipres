//liste de tout ce qui concerne l'affichage en français
export const MenuHaut={
    deconnexion: 'Me déconnecter',
    changerMDP: 'Changer mot de passe',
    statDocumentJour: 'Statistique des documents modifiés par jour',
    headerAffichageWindow: "GESTION DES DEMANDES DE DOCUMENT",
    headerModifierMDP: "MODIFIER MOT DE PASSE",
    HeaderStat: "STATISTIQUES",
    btnArchive: 'ARCHIVES',
    btnCourrier: 'COURRIERS',
    btnMesCourrier: 'MES COURRIERS',
    btnPlan:"PLAN",
    btnDemande: 'DEMANDES',
  }

  export const MenuGauche={
    menuAideUtilisateur: 'AIDE UTILISATEURS',
    typeFAQ: 'Type FAQ',
    typePDF: 'Type PDF',
    menuGestionUtilisateur: "UTILISATEURS",
    Droits: "Droits",
    Groupes: "Groupes",
    Profils: 'Profils',
    Utilisateurs: 'Utilisateurs',
    menuAdministration: 'ADMINISTRATION',
    Parametres: "Paramètres",
    Sauvegardes: "Sauvegardes",
    LogsetTraces: "Logs",
    GestiondesFAQ: 'Gestion des FAQ',
    TypesdeDocuments: 'Types de Documents',
    SousTypesdeDocuments: 'Sous-Types de Documents',
    menuGestionSalleMeuble: 'SALLE-MEUBLE',
    SallesArchives: 'Salles / Bureaux',
    MeublesRangement: 'Meubles Rangement',
    ConteneursArchives: 'Conteneurs Archives',
    CconteneursArchives: 'Classeurs de courriers',
    ArchivesIntermediaire: 'Archives Intermédiaires',
    EtatEdition: 'ETATS & EDITION',
    Etat: 'Etats Financiers',
    Edition: 'Edition',
  }
//PAGES
export const AidePDF={
    module: 'Module',
    description: "Description",
    Visualiser: "Visualiser",
  }

export const AideFaq={
    module: 'Module',
    question: "Question",
    Visualiser: "Visualiser",
    dupliquer: "Dupliquer cette FAQ",
    modifier: "Modifier les informations de cette FAQ",
    supprimer: "Supprimer cette(ces) FAQ(s)",
  }

export const Droits={
    code:'Code',
    module: 'Module',
    menu: "Menu",
    libelle:"Libellé",
    Visualiser: "Visualiser",
    groupeDroit:"Groupes ayant ce droit",
    modifier: "Modifier ce droit",
    profilDroit:"Profil d'appartenance",
    utilisateurDroit: "Utilisateurs ayant ce droit",
    supprimer: "Supprimer ce(ces) droit(s)",
  }

export const Groupes={
    nom:'Nom',
    description: 'Description',
    affectation: "Affecter des membres à ce groupe",
    Visualiser: "Visualiser",
    dupliquer: "Dupliquer ce groupe",
    droitsGroupe:"Droits du groupe",
    membreGroupe:"Membres du groupe",
    modifier: "Modifier ce groupe",
    supprimer: "Supprimer ce(ces) groupe(s)",
  }

export const Parametres={
    libelle:'Libellé',
    valeur: 'Valeur',
    Visualiser: "Visualiser",
    modifier: "Modifier ce Paramètre",
  }

export const Profils={
    nom:'Nom',
    description: 'Description',
    affectation: "'Affecter des droits à ce profil",
    Visualiser: "Visualiser",
    dupliquer: "Dupliquer ce profil",
    droitsProfil:"Droits du profil",
    groupeProfil:"Groupes ayant ce profil",
    modifier: "Modifier ce profil",
    supprimer: "Supprimer ce(ces) profil(s)",
  }
export const Sauvegarde={
    dateSauvegarde:'Date de la sauvegarde',
    nomFichier: 'Nom de la sauvegarde',
    chemin:'Adresse de la sauvegarde',
    supprimer:'Supprimer cette(ces) sauvegarde(s)',
  }

export const Traces={
    action:'Action',
    par: 'Effectuée par',
    dateEnregistrement: "Date",
    heureEnregistrement: 'Heure',
    description: 'Description',
    supprimer: 'Supprimer cette(ces) ligne(s) des traces',
  }

export const Utilisateurs={
    nom:'Nom',
    prenoms: 'Prénoms',
    login: "login",
    email: "email",
    Visualiser: "Visualiser",
    dupliquer: 'Dupliquer cet utilisateur',
    droitsUtilisateur:"Droits de cet utilisateur",
    groupeUtilisateur:"Groupes d'appartenance",
    modifier: 'Modifier cet utilisateur',
    reinitialiser: 'Réinitialiser mot de passe',
    supprimer: 'Supprimer cet(ces) utilisateur(s)',
  }

export const TypeDocument={
    code:'Code',
    incrementConteneur: 'Conteneurs',
    incrementDocument: "Documents",
    nom: "Libellé",
    dureeDeVie: "Durée de vie",
    gestionConcerneDocument: 'Personnalisé',
    categorieDocument:"Catégorie",
    ajouSousType:"Ajouter un sous-type à ce type de document",
    Visualiser: "Visualiser",
    VisualiserSoutype: "Afficher les sous-types",
    dupliquer:'Dupliquer Type document',
    modifier: 'Modifier Type document',
    supprimer:'Supprimer ce(ces) Type(s) document(s)',
  }

export const Conteneur={
    type:"Type",
    code:'Code',
    laSalle: 'Salle',
    leMeuble: "Meuble",
    leCompartiment: "Localisation",
    positionDansCompartiment: "Position",
    Visualiser: "Visualiser",
    dupliquer:'Dupliquer ce conteneur',
    documentConteneur:'Les documents de ce conteneur',
    modifier: 'Modifier les informations de ce conteneur',
    qrCodeConteneur: 'QR Code de ce conteneur',
    supprimer:'Supprimer ce(ces) conteneur(s)',
  }

export const Classeur={
    type:"Type",
    code:'Code',
    laSalle: 'Salle',
    leMeuble: "Meuble",
    leCompartiment: "Localisation",
    positionDansCasier: "Position",
    description: "description",
    Visualiser: "Visualiser",
    dupliquer:'Dupliquer ce classeur',
    documentConteneur:'Les documents de ce classeur',
    modifier: 'Modifier les informations de ce classeur',
    qrCodeConteneur: 'QR Code de ce classeur',
    supprimer:'Supprimer ce(ces) classeur(s)',
    archive:'Envoyer aux archives',
    retourArchive:"Retourner au poste d'enregistrement",
  }

export const Meuble={
    code:'Code',
    type:"Type",
    nombreEtageres: 'Etagères',
    nombreCompartimentsParEtagere: "Compartiments",
    laSalle: "Salle du meuble",
    Visualiser: "Visualiser",
    dupliquer:'Dupliquer ce conteneur',
    modifier: 'Modifier les informations de ce meuble',
    supprimer:'Supprimer ce(ces) meuble(s)',
    compartimentMeuble: 'Voir les compartiments de ce meuble',
  }

export const Rubrique={
    code:'Code',
    libelle:"Libelle",
    type:"Type",
    Visualiser: "Visualiser",
    dupliquer:'Dupliquer cette rubrique',
    modifier: 'Modifier les informations de cette rubrique',
    supprimer: 'Supprimer cette(ces) rubrique(s)',
  }

export const SousRubrique={
    code:'Code',
    libelle: "Libellé",
    rubrique: 'Rubriques',
    Visualiser: "Visualiser",
    dupliquer:'Dupliquer cette rubrique',
    modifier: 'Modifier les informations de cette rubrique',
    supprimer: 'Supprimer cette(ces) rubrique(s)',
  }


//WINDOWS
export const MailWindow={
  expediteur:'Expéditeur',
  objet: "Objet",
  date: 'Date',
  typeCourrier:"Type de courrier",
  Visualiser: "Afficher le contenu du mail",
  importer:  'Importer dans la GEC',
  supprimer:'Supprimer ce(ces) courrier(s)',
  }

  export const CourrierWindow={
    numArrivee:'N° ordre',
    reference: "N° référence",
    objet:"Objet",
    Expediteur:"Expéditeur",
    libelleTypeCourrier:"Type",
    dateCourrier:"Date courrier",
    dateReception:"Date réception",
    dataEcheance:"Date échéance",
    RefCourrierDepart:"Réf: Courrier départ",
    RefCourrierArrivee:"Réf: Courrier arrivée",
    CodeConteneur:"Archivage",
    Destinataire: 'Destinataire',
    typeCourrier:"Type de courrier",
    expriredans: "Expire dans",
    cloturer: "Clôturer ce(s) courrier(s)",
    chezqui:  'Chez qui se trouve ce courrier ?',
    jour:  'JOUR (S)',
    exprire:  'EXPIRE',
    cloture:  'Cloturé',
    }

//FORMULAIRES
  export const FormTypeDocument={
    libelleFRA:"Libellé FRA (*)",
    libelleENG: "Libellé ENG (*)",
    libellePOR: "Libellé POR (*)",
    code: "Code (*)",
    dureeDevie: "Durée de vie (*)",
    categorie: "Catégorie du document",
    concerne:"Les documents de ce type concernent une personne ?",
    save:"ENREGISTRER",
  }
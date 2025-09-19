//liste de tout ce qui concerne l'affichage en français
export const MenuHaut={
    deconnexion: 'Disconnect',
    changerMDP: 'Change password',
    statDocumentJour: 'Statistics of documents modified per day',
    headerAffichageWindow: "DOCUMENT REQUESTS MANAGEMENT",
    headerModifierMDP: "CHANGE PASSWORD",
    HeaderStat: "STATISTICS",
    btnArchive: 'ARCHIVES',
    btnCourrier: 'COURIERS',
    btnMesCourrier: 'MES COURRIERS',
    btnPlan:"CLASSIFICATION PLAN",
    btnDemande: 'DOCUMENTS REQUEST',
  }
export const MenuGauche={
    menuAideUtilisateur: 'USERS HELP',
    typeFAQ: 'FAQ Type',
    typePDF: 'PDF Type',
    menuGestionUtilisateur: "USER MANAGEMENT",
    Droits: "Rights",
    Groupes: "Groups",
    Profils: 'Profiles',
    Utilisateurs: 'Users',
    menuAdministration: 'ADMINISTRATION',
    Parametres: "Settings",
    Sauvegardes: "Backups",
    LogsetTraces: "Logs",
    GestiondesFAQ: 'FAQ management',
    TypesdeDocuments: 'Document Types',
    SousTypesdeDocuments: 'Document Sub-Types',
    menuGestionSalleMeuble: 'ROOM-CABINET MANAGEMENT',
    SallesArchives: 'Archive rooms',
    MeublesRangement: 'Storage cabinet',
    ConteneursArchives: 'Archive Containers',
    CconteneursArchives: 'Classeurs',
    ArchivesIntermediaire: 'Archive Intermédiaire',
  }

export const PageGeneriqueGestionInfos=(LaClasse)=>{
    let valeur="";
    switch(LaClasse)
    {
      case 'AideFaq':
        valeur="FAQ"
      break;
      case 'AideDocument':
        valeur="User Guide"
      break;
      case 'Groupe':
        valeur="Group"
      break;
      case 'Profil':
        valeur="Profile"
      break;
      case 'Utilisateur':
        valeur="User"
      break;
      case 'Parametre':
        valeur="Setting"
      break;
      case 'Sauvegarde':
        valeur="Backup"
      break;
      case 'Trace':
        valeur="Log"
      break;
      case 'TypeDocument':
        valeur="Document Type"
      break;
      case 'SousTypeDocument':
        valeur="Document Sub-Type"
      break;
      case 'Salle':
        valeur="Archive room"
      break;
      case 'Meuble':
        valeur="Storage cabinet"
      break;
      case 'Conteneur':
        valeur="Archive Container"
      break;
      default:
        break;
    }
    return valeur;
  }
//PAGES
export const AidePDF={
    module: 'Module',
    description: "Description",
    Visualiser: "Display",
  }

export const AideFaq={
    module: 'Module',
    question: "Question",
    Visualiser: "Display",
    dupliquer: "Duplicate this FAQ",
    modifier: "Modify this FAQ",
    supprimer: "Delete this (ese) FAQ(s)",
  }

export const Droits={
    code:'Code',
    module: 'Module',
    menu: "Menu",
    libelle:"Name",
    Visualiser: "Display",
    groupeDroit:"Groups with this right",
    modifier: "Modify this right",
    profilDroit:"Membership Profile",
    utilisateurDroit: "Users with this right",
    supprimer: "Delete this (these) right(s)",
  }

  export const Groupes={
    nom:'Name',
    description: 'Description',
    affectation: "Assign members to this group",
    Visualiser: "Display",
    dupliquer: "Duplicate this group",
    droitsGroupe:"Group rights",
    membreGroupe:"Group members",
    modifier: "Modify this group",
    supprimer: "Delete this(these) group(s)",
  }

export const Parametres={
    libelle:'Name',
    valeur: 'Value',
    Visualiser: "Display",
    modifier: "Modify this setting",
  }

export const Profils={
    nom:'Name',
    description: 'Description',
    affectation: "Assign rights to this profile",
    Visualiser: "Display",
    dupliquer: "Duplicate this profile",
    droitsProfil:"Profile rights",
    groupeProfil:"Groups with this profile",
    modifier: "Modify this profile",
    supprimer: "Delete this(these) profile(s)",
  }

export const Sauvegarde={
    dateSauvegarde:'Backup date',
    nomFichier: 'Backup name',
    chemin:'Backup address',
    supprimer:'Delete this(these) backup(s)',
  }

export const Traces={
    action:'Action',
    par: 'Done by',
    dateEnregistrement: "Date",
    heureEnregistrement: 'Hour',
    description: 'Description',
    supprimer: 'Delete this (these) log line(s)',
  }

export const Utilisateurs={
    nom:'Name',
    prenoms: 'First names',
    login: "Login",
    email: "Email",
    Visualiser: "Display",
    dupliquer: 'Duplicate this user',
    droitsUtilisateur:"Rights of this user",
    groupeUtilisateur:"User Membership Groups",
    modifier: 'Modify this user',
    reinitialiser: 'Reset password',
    supprimer: 'Delete this(these) user(s)',
  }

export const TypeDocument={
    code:'Code',
    incrementConteneur: 'Containers',
    incrementDocument: "Documents",
    nom: "Name",
    dureeDeVie: "Lifetime",
    gestionConcerneDocument: 'Personnalisé',
    categorieDocument:"Category",
    ajouSousType:"Add a subtype to this document type",
    Visualiser: "Display",
    VisualiserSoutype: "Afficher les sous-types",
    dupliquer:'Duplicate this document type',
    modifier: 'Modify this document type',
    supprimer:'Delete this(these) Document type(s)',
  }

export const Conteneur={
    type:"Type",
    code:'Code',
    laSalle: 'Archive room',
    leMeuble: "Storage cabinet",
    leCompartiment: "Location",
    positionDansCompartiment: "Position",
    Visualiser: "Display",
    dupliquer:'Duplicate this container',
    documentConteneur:'Documents in this container',
    modifier: "Modify this container's information",
    qrCodeConteneur: 'QR Code of this container',
    supprimer:'Delete this(these) container(s)',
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
    dupliquer:'Dupliquer ce conteneur',
    documentConteneur:'Les documents de ce classeur',
    modifier: 'Modifier les informations de ce classeur',
    qrCodeConteneur: 'QR Code de ce conteneur',
    supprimer:'Supprimer ce(ces) classeur(s)',
    archive:'Envoyer aux archives',
    retourArchive:"Retourner le classeur au poste d'enregistrement",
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

export const Salle={
    code:'Code',
    nom:"Nom",
    type:"Type",
    description: 'Description',
    Visualiser: "Visualiser",
    dupliquer:'Dupliquer cette salle',
    modifier: 'Modifier les information de cette salle',
    supprimer: 'Supprimer cette(ces) salle(s)',
  }

export const SousTypeDocument={
    code:'Code',
    nom: "Libellé",
    totalElements: 'Sous-types',
    feuille: 'Feuille',
    dureeDeVie: "Durée de vie",
    ajouSousType:"Ajouter un sous-type à ce type de document",
    Visualiser: "Visualiser",
    VisualiserSoutype: "Afficher les sous-types",
    modifier:  'Modifier sous-type document',
    supprimer:'Supprimer ce(ces) sous-type(s) document(s)',
  }
//WINDOWS
export const MailWindow={
  expediteur:'From',
  objet: "Subject",
  date: 'Date',
  typeCourrier:"Type of mail",
  Visualiser: "Show mail content",
  importer:  'Import to the EMM',
  supprimer:'Delete this(these) mail(s)',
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
    jour:  'DAY (S)',
    exprire:  'EXPIRED',
    cloture:  'Cloturé',
    }

//FORMULAIRES
export const FormTypeDocument={
    libelleFRA:"Type name (FRE*)",
    libelleENG: "Type name (ENG*)",
    libellePOR: "Type name (POR*)",
    code: "Code (*)",
    dureeDevie: "Lifetime (*)",
    categorie: "Document Category",
    concerne:"Do documents of this type relate to a person?",
    save:"SAVE",
  }
//liste de tout ce qui concerne l'affichage en français
export const MenuHaut={
    deconnexion: 'Desconectar',
    changerMDP: 'Mudar senha',
    statDocumentJour: 'Estatísticas de documentos modificados por dia',
    headerAffichageWindow: "GESTÃO DE SOLICITAÇÕES DE DOCUMENTOS",
    headerModifierMDP: "MUDAR SENHA",
    HeaderStat: "ESTATISTICAS",
    btnArchive: 'ARQUIVOS',
    btnCourrier: 'CORREIOS',
    btnMesCourrier: 'MES COURRIERS',
    btnPlan:"PLANO DE CLASSIFICAÇÃO",
    btnDemande: 'PEDIDOS DE DOCUMENTOS',
  }

  export const MenuGauche={
    menuAideUtilisateur: 'AJUDA PARA USUÁRIOS',
    typeFAQ: 'perguntas frequentes',
    typePDF: 'Tipo PDF',
    menuGestionUtilisateur: "GERENCIAMENTO USUÁRIOS",
    Droits: "Direitos",
    Groupes: "Grupos",
    Profils: 'Perfis',
    Utilisateurs: 'Usuários',
    menuAdministration: 'ADMINISTRAÇÃO',
    Parametres: "Configurações",
    Sauvegardes: "Backups",
    LogsetTraces: "Logs",
    GestiondesFAQ: 'Gerenciamento de FAQ',
    TypesdeDocuments: 'Tipos de Documentos',
    SousTypesdeDocuments: 'Subtipos de Documentos',
    menuGestionSalleMeuble: 'GESTÃO SALAS-ARMÁRIOS',
    SallesArchives: 'Salas de arquivo',
    MeublesRangement: 'Armário de armazenamento',
    ConteneursArchives: 'Contêineres de arquivo',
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
        valeur="Guia de usuario"
      break;
      case 'Groupe':
        valeur="Grupo"
      break;
      case 'Profil':
        valeur="Perfil"
      break;
      case 'Utilisateur':
        valeur="Usuário"
      break;
      case 'Parametre':
        valeur="configuração"
      break;
      case 'Sauvegarde':
        valeur="Backup"
      break;
      case 'Trace':
        valeur="Log"
      break;
      case 'TypeDocument':
        valeur="Tipo de Documento"
      break;
      case 'SousTypeDocument':
        valeur="Subtipo de Documento"
      break;
      case 'Salle':
        valeur="Sala de arquivo"
      break;
      case 'Meuble':
        valeur="Armário"
      break;
      case 'Conteneur':
        valeur="Contêineres de arquivo"
        break;
      default:
        break;
    }
    return valeur;
  }

//PAGES
  export const AidePDF={
    module: 'Módulo',
    description: "Descrição",
    Visualiser: "Visão",
  }

export const AideFaq={
    module: 'Module',
    question: "Pergunta",
    Visualiser: "Visão",
    dupliquer: "Duplique esta FAQ",
    modifier: "Modifique as informações nesta FAQ",
    supprimer: "Remover esta(s) FAQ(s)",
  }

export const Droits={
    code:'Codificado',
    module: 'Módulo',
    menu: "Menu",
    libelle:"Nome",
    Visualiser: "Visão",
    groupeDroit:"Grupos com este direito",
    modifier: "Modificar este direito",
    profilDroit:"Perfil de membro",
    utilisateurDroit: "Usuários com este direito",
    supprimer: "Remover este(s) direito(s)",
  }

export const Groupes={
    nom:'Nome',
    description: 'Descrição',
    affectation: "Atribuir membros a este grupo",
    Visualiser: "Visão",
    dupliquer: "Duplicar este grupo",
    droitsGroupe:"Direitos do grupo",
    membreGroupe:"Membros do grupo",
    modifier: "Modificar este grupo",
    supprimer: "Remover este(s) grupo(s)",
  }

export const Parametres={
    libelle:'Nome',
    valeur: 'Valor',
    Visualiser: "Visão",
    modifier: "Modificar este parâmetro",
  }

export const Profils={
    nom:'Nome',
    description: 'Description',
    affectation: "Atribuir direitos a este perfil",
    Visualiser: "Visão",
    dupliquer: "Duplicar este perfil",
    droitsProfil:"Direitos do perfil",
    groupeProfil:"Grupos com este perfil",
    modifier: "Modificar este perfil",
    supprimer: "Remover este(s) perfil(is)",
  }

export const Sauvegarde={
    dateSauvegarde:'Data de backup',
    nomFichier: 'Nome do backup',
    chemin:'Link de backup',
    supprimer:'Remover este(s) backup(s)',
  }

export const Traces={
    action:'Ação',
    par: 'Feito por',
    dateEnregistrement: "Data",
    heureEnregistrement: 'Hora',
    description: 'Description',
    supprimer: 'Remover esta(s) linha(s) de log',
  }

export const Utilisateurs={
    nom:'Nome',
    prenoms: 'Primeiro nome',
    login: "Login",
    email: "Email",
    Visualiser: "Visão",
    dupliquer: 'Duplicar este usuário',
    droitsUtilisateur:"Direitos deste usuário",
    groupeUtilisateur:"Grupos de associação de usuários",
    modifier: 'Modificar este usuário',
    reinitialiser: 'Redefinir senha',
    supprimer: 'Remover este(s) usuário(s)',
  }

export const TypeDocument={
    code:'Codificado',
    incrementConteneur: 'Contêineres',
    incrementDocument: "Documentos",
    nom: "Nome",
    dureeDeVie: "A vida útil",
    gestionConcerneDocument: 'Personalizado',
    categorieDocument:"Categoria",
    ajouSousType:"Adicionar um subtipo a este tipo de documento",
    Visualiser: "Visão",
    VisualiserSoutype: "Afficher les sous-types",
    dupliquer:'Duplicar tipo de documento',
    modifier: 'Modificar tipo de documento',
    supprimer:'Remover este(s) Tipo(s) de documento',
  }

export const Conteneur={
    type:"Typo",
    code:'Codificado',
    laSalle: 'Sala de arquivo',
    leMeuble: "Armário",
    leCompartiment: "Localização",
    positionDansCompartiment: "Posição",
    Visualiser: "Visão",
    dupliquer:'Duplicar este contêiner',
    documentConteneur:'Documentos neste contêiner',
    modifier: 'Modificar as informações deste contêiner',
    qrCodeConteneur: 'QR Code deste contêiner',
    supprimer:'Remover este(s) contêiner(es)',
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
  expediteur:'Expéditeur',
  objet: "Objet",
  date: 'Date',
  typeCourrier:"Tipo de correio",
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
    jour:  'JOURS',
    exprire:  'EXPIRED',
    cloture:  'Cloturé',
    }

//FORMULAIRES
export const FormTypeDocument={
    libelleFRA:"Nome do typo (FRA*)",
    libelleENG: "Nome do typo (ENG*)",
    libellePOR: "Nome do typo (POR*)",
    code: "Código (*)",
    dureeDevie: "A vida útil (*)",
    categorie: "Categoria do documento",
    concerne:"Documentos deste tipo referem-se a uma pessoa?",
    save:"SALVAR",
  }
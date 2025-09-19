import  { useState,useEffect,useRef ,forwardRef, useImperativeHandle} from 'react';
import { Button } from "@progress/kendo-react-buttons";
import { Toast } from 'primereact/toast';
import { confirmDialog, confirmDialogData } from './config/mainFunctions';
import GenericGrid from './grid/GenericGrid';
import GenericWindow from './dialogs/GenericWindow';
import AffichageWindow from './dialogs/AffichageWindow';
import Confirm from './dialogs/Confirm';
import GridDragDropWindow from './dialogs/GridDragDropWindow';
import PdfQRCodeWindow from './dialogs/PdfQRCodeWindow';
import GetDataOnce from './dal/GetDataOnce';
import { URL_PREFIX } from './config/url-prefix';
import {PageGeneriqueGestionInfos as GestionInfosEn} from "./config/langue/en";
import {PageGeneriqueGestionInfos as GestionInfosPor} from "./config/langue/por";
import SendFormData from './dal/SendFormData';
import ImporterFichierWindow from './dialogs/ImporterFichierWindow';
import AffichageContenuConteneurWindow from './dialogs/AffichageContenuConteneurWindow'
import HtmlTypeWindow from './dialogs/HtmlTypeWindow';
import SendData from './dal/SendData';



const PageGenerique = forwardRef(({table,currentuser,columns,filtreGlobal,valeurcontextmenu},ref) => {
  /* console.log("eeeeeeeeeeeeeeee");
  console.log(table); */
  const lang=window.sessionStorage.getItem("lang");
  const tableInfos=table.split('_');
  const LePackage=tableInfos[0];
  //const LaClasse=tableInfos[1];
  const [LaClasse,setLaClasse]=useState(tableInfos[1]);
  const LaClasse_Separate_Case=lang==="FRA"?CamelCase_to_Normal(LaClasse):(lang==="ENG"?GestionInfosEn(LaClasse):GestionInfosPor(LaClasse));
  const UrlClasse=LePackage+'.'+ ((LaClasse==="ArchivesIntermediaire")?"Cconteneur":LaClasse);
  let Url=URL_PREFIX+'generic/lister?classe='+UrlClasse;
  const [valeur,setValeur]=useState([]);
  const[urlAffichage,setUrlAffichage]=useState('');
  const toast = useRef(null); 
  const toastCF = useRef(null);
  const toastError = useRef(null);
  const[id,setId]=useState(-1);
  const[message,setMessage]=useState('');
 /*  const[selectedIds,setSelectedIds]=useState(''); */
  const [visibleGenericWindow,setVisibleGenericWindow]=useState(false);
  const [visibleImporterFichierWindow,setVisibleImporterFichierWindow]=useState(false);
  const [visiblePDFWindow,setVisiblePDFWindow]=useState(false);
  const [visibleAffichageWindow,setVisibleAffichageWindow]=useState(false);
  const [visibleGridDragDropWindow,setVisibleGridDragDropWindow]=useState(false);
  const [typeAffichage,setTypeAffichage]=useState("");
  const [titreFenetre,setTitreFenetre]=useState("");
  const [modeFormulaire,setModeFormulaire]=useState("N");
  const [styleWindow,setStyleWindow]=useState({ width: '550px'});
  const [formatAffichage,setFormatAffichage]=useState("file");
  const [typeFichier,setTypeFichier]=useState("*");
  const [visibleHtmlTypeWindow,setVisibleHtmlTypeWindow]=useState(false);
  const [html,setHtml]=useState('');
  const [infosAffectation,setInfosAffectation]=useState({maitre:null,maitreId:null,details:null,detailsClasse:null});
  
  const [visibleContenuConteneurWindow,setVisibleContenuConteneurWindow]=useState(false);
  const [sousTypeOfType,setSousTypeOfType]=useState("");
  let visibleButtonNew=true;
  let visibleImportation=false;
  let visibleRapport=false;

 
  
  if(LaClasse==="ArchivesIntermediaire"){
    Url+='&vue=vue_gec_cconteneur_intermediaire';
  }
  else if(LaClasse==="Armoire"){
    Url+='&vue=vue_gec_armoire';
  }
  else if(LaClasse==="Meuble"){
    Url+='&vue=vue_ged_meuble';
  }
  else if(LaClasse==="Conteneur"){
    Url+='&vue=vue_ged_conteneur';
  }
  else if(LaClasse==="Demande"){
    Url+='&vue=vue_ged_demande';
  }
  else if(LaClasse==="Interim"){
    Url+='&vue=vue_generic_interim';
    visibleRapport=true;
  }
  else if(LaClasse.startsWith('Etat')){
    Url=URL_PREFIX+'generic/lister?classe=generic.Etat&module=GEC';
  }
 
  if(['Parametre','Trace','Sauvegarde','Droit','Etat','ArchivesIntermediaire'
    ,'Demande','TypeCourrierArrivee','TypeCourrierDepart','SousTypeDocument'].includes(LaClasse)||
  tableInfos.includes('AideDocument'))
    visibleButtonNew=false;
  
  
  useEffect (()=>{
    GetDataOnce(Url).then((r)=>{
      if(r.data)
        setValeur(r.data)
    })
  },[Url]); 

 
  const rechargeGrille=(Url)=>{
    GetDataOnce(Url).then((r)=>{
      if(r.data)
        setValeur(r.data)
    }) 
  }
  //declaration des fonction dans useImperativeHandle qui peuvent etre accessibles depuis les composants parents
  useImperativeHandle(ref, () => ({

    affecterEnregistrement (element,maitre,maitreId,details,detailsClasse) {
      setVisibleGridDragDropWindow(true);
      setTitreFenetre("Affectation des "+details+" au "+LaClasse_Separate_Case+" : "+element.nom);
      setInfosAffectation({maitre:maitre,maitreId:maitreId,details:details,detailsClasse:detailsClasse})
    },
    afficherEnregistrement (element) {
      setVisibleGenericWindow(true);
      setTitreFenetre("Informations "+LaClasse_Separate_Case);
      setModeFormulaire("V");
      setId(element.id);
    },
    afficherPDF (element) {
      setUrlAffichage(URL_PREFIX+'ged/telechargerAide?nom=Administration.pdf');
      setVisiblePDFWindow(true);
      setTitreFenetre("Informations "+LaClasse_Separate_Case);
      setStyleWindow({ width: '80%',height:'100%'})
      setFormatAffichage('pdf');
      setId(element.id);
    },
     afficherQRCode(element) {
      setUrlAffichage(URL_PREFIX+'ged/genererQRCodeConteneur?&id='+element.id+'&classe=ged.'+LaClasse);
      setVisiblePDFWindow(true);
      setTitreFenetre("QRCode du conteneur : "+element.code);
      setFormatAffichage('qrcode');
      setStyleWindow({ width: '60%',height:'600px'})
    },
    dupliquerEnregistrement  (element)  {
      setVisibleGenericWindow(true);
      setTitreFenetre("Enregistrement "+LaClasse_Separate_Case);
      setModeFormulaire("D");
      setId(element.id);
    },
    elementsEnregistrement (element,nom,elements)  {
      setUrlAffichage(URL_PREFIX+LePackage+'/get'+elements+'s'+LaClasse+'?id='+element.id.toString());        
      setTitreFenetre(elements+"s "+LaClasse_Separate_Case+' : '+nom);
      setTypeAffichage(elements.toLowerCase());
      setVisibleAffichageWindow(true);
      setId(element.id);
    },
    detailsEnregistrement (element,nom,details) {
      setUrlAffichage(URL_PREFIX+'generic/getElements?maitre='+UrlClasse+'&maitreId='+element.id.toString()+'&details='+details+'s');
      setTitreFenetre(details+"s "+LaClasse_Separate_Case+' : '+nom);
      setTypeAffichage(details);
      setVisibleAffichageWindow(true);
      setId(element.id);
    },
    modifierEnregistrement  (element)  {
      setVisibleGenericWindow(true);
      setTitreFenetre("Modification "+LaClasse_Separate_Case);
      setModeFormulaire("U");
      setId(element.id);
    },
    reinitialiserMDP (element) {
      setId(element.id);
      confirmDialog(toastCF,"Voulez-vous vraiment réinitialiser le mot de passe ?",toggleDialog,"reinitialisation");
    },
    
    supprimerEnregistrement  (element)  {
      setId(element.id);
      confirmDialogData(toastCF,"Voulez-vous vraiment supprimer cet enregistrement ?",toggleDialog,"suppression",element);
    },
    supprimerConteneur  (element)  {
      setId(element.id);
      confirmDialogData(toastCF,"Voulez-vous vraiment supprimer ce conteneur ?",toggleDialog,"suppression conteneur",element);
    },
    ajouterSousTypeCourrier (element)  {
      if(element.feuille>0)
        toast.current.show({severity:'error', summary: 'Echec', detail:'Ce sous-type est une feuille! \n\r Il ne peut plus avoir de sous types', life: 3000});
      else{
        setTitreFenetre("Enregistrement "+LaClasse_Separate_Case);
        if(LaClasse==="TypeCourrierArrivee"){
          setSousTypeOfType("SousTypeCourrierArrivee");
        }
        else if(LaClasse==="TypeCourrierDepart"){
          setSousTypeOfType("SousTypeCourrierDepart");
        }
        setTitreFenetre("Enregistrement sous type courrier du type "+element.code);
        setId(element);
        setModeFormulaire("N");
        setVisibleGenericWindow(true);
      }
    }
    ,
    ajouterSousTypeDocument (element)  {
      if(element.feuille>0)
        toast.current.show({severity:'error', summary: 'Echec', detail:'Ce sous-type est une feuille! \n\r Il ne peut plus avoir de sous types', life: 3000});
      else{
        setTitreFenetre("Enregistrement "+LaClasse_Separate_Case);
        if(LaClasse==="TypeDocument"){
          setSousTypeOfType("SousTypeDocument");
          setTitreFenetre("Enregistrement sous type document du type "+element.code);
        }
        setId(element);
        setModeFormulaire("N");
        setVisibleGenericWindow(true);
      }
    },
    retourAuxArchives  (element)  {
      setId(element.id);
      confirmDialogData(toastCF,"Voulez-vous vraiment retourner le classeur ?",toggleDialog,"retour Archive",element);
    },
    
    executerDemande  (element)  {
      if(element.statutDemande!=="EXECUTEE")
      {
        setId(element.id);
        confirmDialogData(toastCF,"Voulez-vous vraiment exécuter cette demande ?",toggleDialog,"execution",element);
      }
      else
      {
        AfficherToastErreur("Attention! Cette demande est déjà exécutée. ");
      }
    },

    retourDocument  (element)  {
      setId(element.id);
        confirmDialogData(toastCF,"Le document physique vous est vraiment retourné ?",toggleDialog,"retour document",element);
    },
    receptionDocument  (element)  {
      if(element.statutDemande==="EXECUTEE")
      {
        setId(element.id);
        confirmDialogData(toastCF,"Avez-vous vraiment réceptioné le document physique ?",toggleDialog,"reception document",element);
      }
      else
      {
        AfficherToastErreur("Attention! Cette demande n'est pas encore exécutée. ");
      }
     
    },
     annulerInterim  (element)  {
      setId(element.id);
      confirmDialogData(toastCF,"Voulez-vous vraiment annuler l'intérim pour '"+element.nomprenoms+"' ?",toggleDialog,"annuler interim",element);
    },
    contenuClasseur  (element)  {
      setId(element.id);
      setVisibleContenuConteneurWindow(true);
      setTitreFenetre("Reconditionnement des courriers ");
    },

    importerEtat (element) {
      setVisibleImporterFichierWindow(true);
      setId(element.id);
      setTitreFenetre("JOINDRE LE FICHIER DE L'ETAT DEFINITIF");
      setTypeFichier(".XLSX,.XLS");

    },
    infosAffichage (element){
      SendData(URL_PREFIX+'ged/getInfosConteneur?id='+element.conteneur_id)
      .then((r)=>{
        setHtml( r.conteneur+r.salle+r.meuble+r.etagere+r.compartiment+r.position+'###'+r.formtatQRCode);
        setVisibleHtmlTypeWindow(true);
        setTitreFenetre("INFORMATION D'ARCHIVAGE DU DOCUMENT");
      })
    },

    }
  ));
  
  const handleClickSaveBase=()=>{
    confirmDialog(toastCF,"Voulez-vous vraiment sauvegarder la base de données ?",toggleDialog,"sauvegarde base");
  };

  const handleClickSaveLog=()=>{
    confirmDialog(toastCF,"Voulez-vous vraiment sauvegarder les logs de l'application ?",toggleDialog,"sauvegarde log");
  };

  const toggleDialog = (choix,typeConfirme,element) => {
    if(choix==='oui')
    {
      var formData = new FormData();
      var url='';
      if(typeConfirme==="suppression")
      {
        formData.append("ids", element.id);
        formData.append("classe", UrlClasse);
        formData.append("lastUserId", currentuser.id.toString());
        url=URL_PREFIX+'generic/supprimer';
      }
      else if(typeConfirme==="suppression conteneur")
      {
        url=URL_PREFIX+'ged/detruireConteneur?id='+element.id;
      }
      else if(typeConfirme==="reinitialisation")
      {
        formData.append("id", id.toString());
        formData.append("lastUserId", currentuser.id.toString());
        url=URL_PREFIX+'generic/reinitialiserMdpUtilisateur';
      }
      else if(typeConfirme==="sauvegarde base")
      {
        formData.append("id", id.toString());
        formData.append("lastUserId", currentuser.id.toString());
        url=URL_PREFIX+'generic/sauvegarderBaseDeDonnees';
      }
      else if(typeConfirme==="sauvegarde log")
      {
        formData.append("id", id.toString());
        formData.append("lastUserId", currentuser.id.toString());
        url=URL_PREFIX+'generic/sauvegarderLog';
      }
      else if(typeConfirme==="retour Archive")
      {
          formData.append("classe", "gec.Cconteneur");
          formData.append("id", element.id);
          formData.append("etat","COURANT");
          formData.append("casier_id",element.casier_id);
          formData.append("lastUserId", currentuser.id);
          url=URL_PREFIX+'generic/modifier';
      }
      else if(typeConfirme==="execution")
      {
          formData.append("classe", "ged.Demande");
          formData.append("id", element.id);
          formData.append("statutDemande", "EXECUTEE");
          formData.append("executant_id",currentuser.id);
          formData.append("lastUserId", currentuser.id);
          url=URL_PREFIX+'generic/modifier';
      }
      else if(typeConfirme==="retour document")
      {
          url=URL_PREFIX+'ged/retourDocument?demandeId='+ element.id+'&documentId='+element.document_id;
      }
      else if(typeConfirme==="reception document")
      {
          url=URL_PREFIX+'ged/receptionDocument?demandeId='+ element.id+'&documentId='+element.document_id+'&requerantId='+ element.requerant_id;
      } 
      else if(typeConfirme==="annuler interim") 
      {
        formData.append("id",  element.id);
        formData.append("utilisateurId", currentuser.id.toString());
        url=URL_PREFIX+'geb/annulerInterim';
      }
      
      const result=SendFormData(url,formData);
      const reponse=()=>{
        result.then((r)=>{
          if(r.success)
            {
              toast.current.show({severity:'success', summary: 'Success', detail:typeConfirme+' effectuée avec succès', life: 3000});
              
              rechargeGrille(Url);
          }
          else
            toast.current.show({severity:'error', summary: 'Echec', detail:'Echec de '+typeConfirme+' !', life: 3000});
          
          })
      }
      reponse();
    }
   
    toastCF.current.clear();
  };
  
  const handleClickNouvelEnregistrement=()=>{
    setVisibleGenericWindow(true);
    setModeFormulaire("N");
    setTitreFenetre("Enregistrement "+LaClasse_Separate_Case);
    setId(-1);
  };

   const handleClickImporter=()=>{
    setVisibleImporterFichierWindow(true);
    setId(-1);
    if(LaClasse==='Compte')
      setTitreFenetre("JOINDRE LE FICHIER EXCEL DES COMPTES");
    else if (LaClasse==='Poste')
      setTitreFenetre("JOINDRE LE FICHIER EXCEL DES POSTES");
  };

    const handleClickRapport=()=>{
    setVisibleGenericWindow(true);
    setId({"nom":"Etat_Interim"});
    setTitreFenetre("Situtation de l'intérim");
    setModeFormulaire("ET");
  };

  const handletogglePrint=(rowData)=>{
    setVisibleGenericWindow(true);
    setId(rowData);
    setTitreFenetre(rowData.libelle);
    setLaClasse(rowData.nom);
  };

  const handleOnhideGenericWindow=()=>{
    setVisibleGenericWindow(false);
    /* setId(-1);*/
    setLaClasse(tableInfos[1]); 
    rechargeGrille(Url);
  };
  

  const handleOnhideImporterFichierWindow=()=>{
    setVisibleImporterFichierWindow(false);
    rechargeGrille(Url);
  };
  const handleOnhideAffichageWindow=()=>{
    setVisibleAffichageWindow(false);
    rechargeGrille(Url);
  };
  const handleOnhideGridDragDropWindow=()=>{
    setVisibleGridDragDropWindow(false);
  };
 
  const handleContenuConteneurWindow=()=>{
    setVisibleContenuConteneurWindow(false);
  };
  
  const handleOnhidePDFpWindow=()=>{
    setVisiblePDFWindow(false);
    setStyleWindow({ width: '550px'});
  };
  const handleOnhideHtmlTypeWindow=()=>{
    setVisibleHtmlTypeWindow(false);
  };
  function CamelCase_to_Normal(val)
  {
    return val.replace(/([a-z](?=[A-Z]))/g, '$1 ');
  };
  const AfficherToastErreur=(message)=>{
    
    toastError.current.show({severity:'error', summary: 'Echec', detail:message,  sticky: true});
};
  
 
  
  return (
    <div>
      <Toast ref={toast} />
      <Toast ref={toastCF} position="top-center" />
      <Toast ref={toastError} position="top-center" style={{width:"50%",fontSize:"20px"}}/>
      {message&&<Confirm Titre={"Confirmation !"} Message={message} toggleDialog={toggleDialog} />}
      <GenericWindow  header={titreFenetre} visibilite={visibleGenericWindow}  id={id} modeFormulaire={modeFormulaire}
        handleOnhide={handleOnhideGenericWindow} 
        typeform={(sousTypeOfType==="SousTypeDocument"?sousTypeOfType:(sousTypeOfType.startsWith("SousTypeCourrier")?sousTypeOfType:LaClasse))}  
        currentuser={currentuser} styleWindow={styleWindow} />
      {visiblePDFWindow&&<PdfQRCodeWindow header={titreFenetre} visibilite={visiblePDFWindow}  urlAffichage={urlAffichage}
        handleOnhide={handleOnhidePDFpWindow} styleWindow={styleWindow} formatAffichage={formatAffichage}/>}
      {visibleAffichageWindow&&<AffichageWindow urlAffichage={urlAffichage} typeAffichage={typeAffichage} header={titreFenetre} 
        visibilite={visibleAffichageWindow} handleOnhide={handleOnhideAffichageWindow} currentuser={currentuser} typeform={LaClasse}/>}
      {visibleGridDragDropWindow&&<GridDragDropWindow header={titreFenetre} visibilite={visibleGridDragDropWindow} 
        handleOnhide={handleOnhideGridDragDropWindow} infosAffectation={infosAffectation}
       />}
      {visibleHtmlTypeWindow&&<HtmlTypeWindow header={titreFenetre} visibilite={visibleHtmlTypeWindow} handleOnhide={handleOnhideHtmlTypeWindow} html={html}/>}

       {visibleImporterFichierWindow&&<ImporterFichierWindow id={id} header={titreFenetre} handleOnhide={handleOnhideImporterFichierWindow} visibilite={visibleImporterFichierWindow} 
        classe={UrlClasse} currentuser={currentuser} typeFichier={typeFichier}/>}
        {visibleContenuConteneurWindow&&<AffichageContenuConteneurWindow header={titreFenetre} visibilite={visibleContenuConteneurWindow}
      handleOnhide={handleContenuConteneurWindow} currentuser={currentuser} id={id}/>}

      <div className="titre-page">
        <div className="titre-affichage">
          {"GESTION DES "+LaClasse_Separate_Case.toUpperCase()+"S"}
        </div>
        {LaClasse==='Sauvegarde'&&
          <div>
            <Button className="add" icon="pi k-i-layout-stacked"  onClick={handleClickSaveBase}>Sauvegarder la base</Button>
            <Button className="add" icon="pi k-i-layout-side-by-side"  onClick={handleClickSaveLog}>Sauvegarder les logs </Button>
          </div>
        }
        
        {visibleImportation&&
          <div>
            <Button className="add" icon="pi k-i-layout-stacked"  onClick={handleClickImporter}>Importer</Button>
          </div>
        }

         {visibleRapport&&
          <div>
            <Button className="add" icon="pi k-i-layout-stacked"  onClick={handleClickRapport}>Rapport</Button>
          </div>
        }

        {visibleButtonNew&&
        <Button className="add" icon="plus-circle"  onClick={handleClickNouvelEnregistrement}>
          {"Ajouter "+LaClasse_Separate_Case}
        </Button>
        }

        <div  className="grille">
          <GenericGrid data={valeur} colonnes={columns} champfilterglobal={filtreGlobal} 
            typeGrid={LaClasse} valeurcontextmenu={valeurcontextmenu} handletogglePrint={handletogglePrint}/>
        </div>
      </div>
    </div>
  );
})
 
export default PageGenerique;
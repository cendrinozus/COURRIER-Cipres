import React, { useState,useRef, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Toast } from 'primereact/toast';
import { Badge } from 'primereact/badge';
import { FilterMatchMode } from 'primereact/api';
import { ContextMenu } from 'primereact/contextmenu';
import { Dialog } from 'primereact/dialog';
import { PaginatorTemplate } from '../config/PaginatorTemplate';
import Confirm from './Confirm';
import md5 from "md5";
import PdfQRCodeWindow from './PdfQRCodeWindow';
import SendData from "../dal/SendData";
import HtmlTypeWindow from './HtmlTypeWindow';
import GenericWindow from './GenericWindow';
import ChangementConteneurWindow from './ChangementConteneurWindow';
import { URL_PREFIX } from '../config/url-prefix';
import { TransformDate, confirmDialog } from '../config/mainFunctions';
import GrilleHeaderCourrier from '../config/GrilleHeaderCourrier';
import { recupIds } from '../config/mainFunctions';
/* import AffichagePiecesJointeWindow from './AffichagePiecesJointeWindow'; */
import GetDataOnce from '../dal/GetDataOnce';
import SendFormData from '../dal/SendFormData';
import EnvoiMailWindow from './EnvoiMailWindow';
import AnnoterCourrierWindow from './AnnoterCourrierWindow';
import VisualiserCourrierWindow from './VisualiserCourrierWindow';
import FormCourrierArrivee from '../formulaires/FormCourrierArrivee';
import AffectationCourrierWindow from './AffectationCourrierWindow';
import AffichageWindow from './AffichageWindow';
import { InputText } from 'primereact/inputtext';
import FormCourrierDepart from '../formulaires/FormCourrierDepart';
import GetFileData from '../dal/GetFileData';


const AffichageCourrierWindow = ({handleOnhide,header,visibilite,currentuser,data,colonnes,
  typeForm,champfilterglobal,handleRechargement,handleStat,LetypeCourrier_id}) => {
   
  const cm = useRef(null);
  const toast = useRef(null);
  const toastError = useRef(null);
  const toastCF = useRef(null);
  const [first, setFirst] = useState(0);
  const[id,setId]=useState(-1);
  var idCollaborateur=1;
  const [visiblePDFWindow,setVisiblePDFWindow]=useState(false);
  const [visibleAnnoterWindow,setVisibleAnnoterWindow]=useState(false);
  const [visibleVisualiserCourrierWindow,setVisibleVisualiserCourrierWindow]=useState(false);
  const [visibleHtmlTypeWindow,setVisibleHtmlTypeWindow]=useState(false);
  const [visibleGenericWindow,setVisibleGenericWindow]=useState(false);
  const [typeAffichage,setTypeAffichage]=useState("");
 /*  const [visibleAffichagePieceJointeWindow,setVisibleAffichagePieceJointeWindow]=useState(false); */
  const [visibleChangementConteneurWindow,setVisibleChangementConteneurWindow]=useState(false);
  const [visibleEnvoiMailWindow,setVisibleEnvoiMailWindow]=useState(false);
  const [visibleAffectationCourrierWindow,setVisibleAffectationCourrierWindow]=useState(false);
  const [visibleCourrierArriveeForm,setVisibleCourrierArriveeForm]=useState(false);
  const [visibleAffichageWindow,setVisibleAffichageWindow]=useState(false);
  const [visibleCourrierDepartForm,setVisibleCourrierDepartForm]=useState(false);
  const [selectedElement, setSelectedElement] = useState(null);
  const [selectedRows, setSelectedRows] = useState(null);
  const [rows, setRows] = useState(20);
  const [titreFenetre,setTitreFenetre]=useState("");
  const [modeFormulaire,setModeFormulaire]=useState("N");
  const [typeAffectation,setTypeAffectation]=useState("Multiple");
  const [html,setHtml]=useState('');
  const [globalFilterValue, setGlobalFilterValue] = useState('');
  const[urlAffichage,setUrlAffichage]=useState('');
  const[message,setMessage]=useState('');
  const [loader,setLoader]=useState(false);
  const [typeCourrier_id,setTypeCourrier_id]=useState(LetypeCourrier_id);



  var lesfiltre=  {'global': { value: null, matchMode: FilterMatchMode.CONTAINS }};
  const [filters, setFilters] = useState(lesfiltre);
  for (let x=0;x<champfilterglobal.length;x++){
    lesfiltre[champfilterglobal[x]]={ value: null, matchMode: FilterMatchMode.CONTAINS }  
  }
  
 /* console.log("eeeeeeeeeeeeeeeeeeee");
    console.log(element); */

  
  useEffect ((lesfiltre)=>{
    setFilters(lesfiltre);
  },[]); 




  const contextmenuModel=(element)=>
  {
    const menu=[ 
      {ordre:0,label: 'Visualiser', icon: 'k-icon k-i-toggle-full-screen-mode', command: () => afficherCourrier(element)},
      /* {ordre:1,label: 'Consulter les Pièce Jointes du Courrier', icon: 'k-icon k-i-toggle-full-screen-mode', command: () => afficherDocument(element)}, */
      {ordre:2,label: 'Annoter le courrier', icon: 'pi pi-pencil', command: () => anoterCourrier(element)},
      {ordre:3,label: 'Dupliquer ce courrier', icon: 'pi pi-clone', command: () => dupliquerCourrier(element)},
      {ordre:4,label: 'Transférer le courrier', icon: 'pi pi-user-plus', command: () => transfererCourrier(element)},
      {ordre:5,label: 'Liberer ce(s) courrier(s)', icon: 'pi pi-forward', command: () => libererCourriers(element)},
      {ordre:6,label: 'Remettre ce(s) courrier(s) dans les Instances', icon: 'pi pi-backward', command: () => recupererCourriers(element)},
      {ordre:7,label: 'Réactiver ce(s) courrier(s)', icon: 'pi pi-caret-up', command: () => reactiverCourriers(element)},
      {ordre:8,label: 'Enlever ce(s) courrier(s) des instances de tout le monde', icon: 'pi pi-directions-alt', command: () => retirerCourriers(element)},
      {ordre:9,label: 'Envoyer ce courrier par mail', icon: 'pi pi-envelope', command: () => envoyerMailCourrier(element)},
      {ordre:10,label: 'Modifier les informations relatives au courrier', icon: 'k-icon k-i-change-manually', command: () => modifierDoucment(element)},
      {ordre:11,label: 'Classer ce(s) Courrier(s) [Ranger dans un Conteneur]', icon: 'k-icon k-i-layout-1-by-4', command: () => changerConteneur(element)},
      /* {ordre:12,label: 'Demander le courrier physique', icon: 'k-icon k-i-file', command: () => demandeDocument(element,element.nom,'Droit')}, */
      {ordre:12,label: 'Les personnes ayant en instance ce Courrier', icon: 'pi pi-users', command: () => courrierChezQui(element,element.nom,'Droit')},
      {ordre:13,label: 'Traces et historiques sur ce courrier', icon: 'k-icon k-i-calendar-date', command: () => historiqueDocument(element,element.nom,'utilisateur')},
      {ordre:14,label: 'Information d\'archivage du courrier', icon: 'k-icon k-i-information', command: () => infosAffichage(element)},
      {ordre:15,label: 'Toute Personne ayant reçu ce courrier', icon: 'pi pi-user-edit', command: () => concernesCourrier(element)},
      {ordre:16,label: 'Clôturer ce(s) courrier(s)', icon: 'k-icon k-font-icon k-i-close-circle', command: () => cloturerCourrier(element)},
      {ordre:17,label: 'Supprimer ce(s) courrier(s)', icon: 'k-icon k-i-delete', command: () => supprimerDocument(element)},
      {ordre:18,label: 'Déléguer ce(s) courrier(s)', icon: 'pi pi-reply', command: () => deleguerCourrierConfidentiel(element)},
      {ordre:19,label: 'QR Code de ce(s) courrier(s)', icon: 'pi pi-qrcode', command: () => qrCodeCourrier(element)},
      ]
      let filteredMenu=menu;
      if(["MesArriveeExterne","MesDepartExterne","MesArriveeInterne","MesDepartInterne"].includes(typeForm)){
        filteredMenu=filteredMenu.filter(e=>![2,3,4,5,9,10,11,16,18].includes(e.ordre));
      }
      if(typeForm==="MesArriveeInstance"||typeForm==="MesDepartInstance"){
        filteredMenu=filteredMenu.filter(e=>![6,7,14,16,18].includes(e.ordre) /* && e.ordre!==12 */);
      }
      if(typeForm==="MesArriveeSuivi"||typeForm==="MesDepartSuivi"){
        filteredMenu=filteredMenu.filter(e=>![0,2,3,4,5,6,7,8,9,10,11,13,14,17,18].includes(e.ordre));
      }
      if(typeForm.endsWith("TB")){
        filteredMenu=filteredMenu.filter(e=>![2,3,4,5,6,7,8,9,10,11,13,14,16,17,18].includes(e.ordre));
      }
      if(typeForm.endsWith("Confidentiel")){
        filteredMenu=filteredMenu.filter(e=>![2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].includes(e.ordre));
      }
      if(!currentuser.droits.includes('F11')){
        filteredMenu=filteredMenu.filter(e=>e.ordre!==8);
      }
      if(!currentuser.droits.includes('F26')){
        filteredMenu=filteredMenu.filter(e=>e.ordre!==2);
      }
      if(typeForm==="MesArriveeInstance"&&!currentuser.droits.includes('F28')){
        filteredMenu=filteredMenu.filter(e=>e.ordre!==10);
      }
      if(!currentuser.droits.includes('F31')){
        filteredMenu=filteredMenu.filter(e=>e.ordre!==11);
      }
      if(typeForm==="MesDepartInstance"&&!currentuser.droits.includes('F41')){
        filteredMenu=filteredMenu.filter(e=>e.ordre!==10);
      }
     
      
      
      return filteredMenu;
  } 
  
 
 
  
  const afficherCourrier=(element)=>{
    
    setTitreFenetre("COURRIER N° : "+element.reference);
    setVisibleVisualiserCourrierWindow(true);
    setId(element);
  };

  
  
  const anoterCourrier=(element)=>{
     
      setTitreFenetre("ANNOTATION DU COURRIER : "+element.reference);
      setVisibleAnnoterWindow(true);
      setId(element.id);
  };
  

  const transfererCourrier=(element)=>{
    if(selectedRows){
      let mes=checkNonNumerise(selectedRows);
      if(typeForm.startsWith("MesArrivee")){
        if(mes===""){
          setTitreFenetre("COURRIER N° : "+element.reference);
          setTypeAffectation("Multiple");
          setVisibleAffectationCourrierWindow(true);
        }else{
          AfficherToastErreurPersonnalise("Attention! Les courriers suivants ne sont pas encore numérisés : \r"+mes);
        }
      }else{
        setTitreFenetre("COURRIER N° : "+element.reference);
        setTypeAffectation("Multiple");
        setVisibleAffectationCourrierWindow(true);
      }
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun courrier. ");
    }
  };

  const deleguerCourrierConfidentiel=(element)=>{
    if(selectedRows){
      setTypeAffectation("Unique");
      setVisibleAffectationCourrierWindow(true);
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun courrier. ");
    }
  };

  const checkNonNumerise=(selectedRows)=>{
    let ref="";
    selectedRows.forEach(element => {
      if(element.numerise===0)
        ref+="<div>- "+element.reference.toString()+"</div>";
    });
    return ref;
  }

  const courrierChezQui=(element)=>{
    setTitreFenetre("LES PERSONNES QUI ONT EN INSTANCE LE COURRIER N° : "+element.reference);
    setUrlAffichage(URL_PREFIX+"gec/getCourrierChezQui?classe="+(typeForm.startsWith("MesArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart")+"&id="+element.id);
    setTypeAffichage("CourrierChezQui");
    setVisibleAffichageWindow(true);
    setId(element);
  };

  const concernesCourrier=(element)=>{
    setTitreFenetre("TOUTE PERSONNE AYANT RECU LE COURRIER N° : "+element.reference);
    setUrlAffichage(URL_PREFIX+"gec/getLesConcerneCourrier?classe="+
    ((typeForm.startsWith("MesArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart")+"&id="+element.id));
    setTypeAffichage("lesConcernes");
    setVisibleAffichageWindow(true);
    setId(element);
  };
  

  const libererCourriers=(element)=>{
    if(selectedRows){
      confirmDialog(toastCF,"Voulez-vous vraiment Libérer ce(ces) Courriers(s) ?",toggleDialog,"Liberation");
      
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun courrier. ");
    }
  };

  const reactiverCourriers=(element)=>{
    if(selectedRows){
      confirmDialog(toastCF,"Voulez-vous vraiment réactiver ce(s) courrier(s) ?",toggleDialog,"Reactivation");
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun courrier. ");
    }
  };

  const recupererCourriers=(element)=>{
    if(selectedRows){
      let url=URL_PREFIX+"gec/recupererCourriers?classe="+(typeForm.startsWith("MesArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart")+"&idUtilisateur="+ 
      currentuser.id+'&idCourriers='+ recupIds(selectedRows);
      sendDataInfos(url,'');
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun courrier. ");
    }
  };

  const retirerCourriers=(element)=>{
    if(selectedRows){
      confirmDialog(toastCF,"Voulez-vous vraiment retirer ce(s) courrier(s) des instances de tout le monde ?",toggleDialog,"Retrait");
      
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun courrier. ");
    }
  };

  const changerConteneur=(element)=>{
    if(selectedRows){
      setVisibleChangementConteneurWindow(true);
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun courrier. ");
    }
  };

 const qrCodeCourrier=(element)=>{
    if(selectedRows){
      let urlQrcode=URL_PREFIX+"gec/getQRCodeCourrier?classe="+(typeForm.startsWith("MesArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart")+"&ids="+recupIds(selectedRows)
      GetFileData(urlQrcode).then((r)=>{ 
        const url=URL.createObjectURL(r);
        const tempLink = document.createElement("a");
        tempLink.href = url;
        tempLink.setAttribute( "download", "qrcode.docx" ); // Set the desired filename for the downloaded file
        // Append the <a> element to the body and click it to trigger the download
        document.body.appendChild(tempLink);
        tempLink.click();
        // Clean up the temporary elements and URL
        document.body.removeChild(tempLink);
        window.URL.revokeObjectURL(url);

      });
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun courrier. ");
    }
  };

  const envoyerMailCourrier=(element)=>{
  
    setTitreFenetre("ENVOI DU COURRIER ("+element.reference+") PAR MAIL");
    setVisibleEnvoiMailWindow(true);
    setId(element.id); 
  };
  
 
 
  const historiqueDocument=(element)=>{
    setHtml(element.trace);
    setVisibleHtmlTypeWindow(true);
    setTitreFenetre("HISTORIQUE DES ACTIONS EFFECTUEES SUR LE COURRIER");
    //setId(element.id);
  };
  const infosAffichage=(element)=>{
    if(!element.cconteneur_id && !element.conteneur_id){
      AfficherToastErreur("ATTENTION ! CE COURRIER N'EST PAS ENCORE ARCHIVE");
    }
    else{
      let url="";
      setTitreFenetre("INFORMATION D'ARCHIVAGE DU COURRIER");
      if(element.conteneur_id){
        url=URL_PREFIX+'ged/getInfosConteneur?id='+element.conteneur_id;
        SendData(url).then((r)=>{
          setHtml( r.conteneur+r.salle+r.meuble+r.etagere+r.compartiment+r.position+'###'+r.formtatQRCode);
          setVisibleHtmlTypeWindow(true);
        });
      } 
      else{
        url=URL_PREFIX+'ged/getInfosCconteneur?id='+element.cconteneur_id;
        SendData(url).then((r)=>{
          setHtml( r.conteneur+r.bureau+r.armoire+r.palette+r.casier+r.position+'###'+r.formtatQRCode);
          setVisibleHtmlTypeWindow(true);
        });
      }
      
      
    }
    

    /* if(element.cconteneur_id){
      let url=URL_PREFIX+'ged/getInfosCconteneur?id='+element.cconteneur_id;
      SendData(url).then((r)=>{
        setHtml( r.conteneur+r.bureau+r.armoire+r.palette+r.casier+r.position+'###'+r.formtatQRCode);
        setVisibleHtmlTypeWindow(true);
        setTitreFenetre("INFORMATION D'ARCHIVAGE DU COURRIER");
      });
    }
    else
      AfficherToastErreur("ATTENTION ! CE COURRIER N'EST PAS ENCORE ARCHIVE"); */

   
  };
  const modifierDoucment=(element)=>{
   
    if(typeForm.startsWith("MesArrivee")){
      setVisibleCourrierArriveeForm(true);
      setTypeCourrier_id(element.typeCourrierArrivee_id);
    }
    else{
      setVisibleCourrierDepartForm(true);
      setTypeCourrier_id(element.typeCourrierDepart_id);
    }
    setTitreFenetre("MODIFICATION REF.: "+element.reference);
    setId(element.id); //ici id prend tout l'objet courrier qui est element
    setModeFormulaire("U");
  };

  const dupliquerCourrier=(element)=>{
   
    if(typeForm.startsWith("MesArrivee")){
      setVisibleCourrierArriveeForm(true);
      setTypeCourrier_id(element.typeCourrierArrivee_id);
    }
    else{
      setVisibleCourrierDepartForm(true);
      setTypeCourrier_id(element.typeCourrierDepart_id);
    }
    setTitreFenetre("NOUVEAU COURRIER");
    setId(element.id); //ici id prend tout l'objet courrier qui est element
    setModeFormulaire("D");
  };

  const supprimerDocument=(element)=>{
    if(selectedRows){
      if(currentuser.droits.includes('F42')){
        confirmDialog(toastCF,"Voulez-vous vraiment supprimer "+(selectedRows.length>1?'ces '+selectedRows.length+' courrier(s)':'ce courrier')+" ?",toggleDialog,"Suppression");
      }
      else{
        let mes=checkProprietaires(selectedRows);
        if(mes===""){
          confirmDialog(toastCF,"Voulez-vous vraiment supprimer "+(selectedRows.length>1?'ces '+selectedRows.length+' courrier(s)':'ce courrier')+" ?",toggleDialog,"Suppression");
        } 
        else{
          AfficherToastErreurPersonnalise("Attention! Vous n'êtes pas propriétaire de ces courriers : \r"+mes);
        }
      }
      
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun courrier. ");
    }
   
  };

  const checkProprietaires=(selectedRows)=>{
    let ref="";
    selectedRows.forEach(element => {
      if(!element.trace.includes('enregistré par <font color="#256FBC">'+currentuser.civilite+' '+currentuser.nom+' '+currentuser.prenoms+'</font>.'))
        ref+="<div>- "+element.reference.toString()+"</div>";
    });
    return ref;
  };

  const cloturerCourrier=(element)=>{
    if(selectedRows){
      confirmDialog(toastCF,"Voulez-vous vraiment Clôturer ?",toggleDialog,"Cloture");
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun courrier. ");
    }
  };
  const toggleDialog = (choix,typeConfirme) => {
    if(choix==='oui')
    {
      let url="";
      switch(typeConfirme)
      {
        case "Suppression":
          url=URL_PREFIX+'generic/supprimer';
          sendFormInfos(url,recupIds(selectedRows),'Suppression effectuée avec succès');  
          break;
        case "Cloture":
          url=URL_PREFIX+'gec/cloturerCourriers'
          sendFormInfos(url,recupIds(selectedRows),'Cloture effectuée avec succès');
          break;
        case "Reactivation":
          url=URL_PREFIX+'gec/reactiverCourriers'
          sendFormInfos(url,recupIds(selectedRows),'Reactivation effectuée avec succès');
          break;  
        case "Liberation":
          url=URL_PREFIX+'gec/libererCourriers'
          sendFormInfos(url,recupIds(selectedRows),'Enregistrement effectué avec succès');
          break;
        case "Retrait":
          url=URL_PREFIX+"gec/retirerCourriers?classe="+(typeForm.startsWith("MesArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart")+"&idUtilisateur="+
          currentuser.id+'&idCourriers='+ recupIds(selectedRows);
          sendDataInfos(url,'');
          break;
        case "Delegation":
          url=URL_PREFIX+'gec/deleguerCourrier'
          sendFormInfos(url,recupIds(selectedRows),'Enregistrement effectué avec succès');
          break;    
        default:
          break;
      }
    }
    toastCF.current.clear();
    setMessage('');
    setSelectedRows(null);
  };

  const sendFormInfos=(url,ids,message)=>{
    if(ids!==""){
      var formData = new FormData();
      formData.append("idUtilisateur", currentuser.id);
      formData.append("ids", ids);
      formData.append("idCollaborateur", idCollaborateur);
      formData.append("classe", typeForm.startsWith("MesArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart");
      SendFormData(url,formData).then((r)=>{
        if(r.success){
          toast.current.show({severity:'success', summary: 'Success', detail:(message?message:r.message), life: 3000});
          if(typeForm.endsWith("Confidentiel"))
            handleRechargement();
          else
            handleRechargement(typeCourrier_id);
          handleStat();
        }
        else
          toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
      }) 
    }
  };
  const sendDataInfos=(url,message)=>{
    GetDataOnce(url).then((r)=>{
      if(r.success){
        toast.current.show({severity:'success', summary: 'Success', detail:(message?message:r.message), life: 3000});
        handleStat();
        handleRechargement(typeCourrier_id);
      }
      else
        toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
    }) 
  };

  
  const AfficherToast=(reponse,typeconfirme)=>{
    if(reponse.success)
      toast.current.show({severity:'success', summary: 'Success', detail:typeconfirme+' effectué(e) avec succès', life: 2000});
    else
      toast.current.show({severity:'error', summary: 'Echec', detail:typeconfirme+' non effectué(e)!', life: 2000});
  };

  const AfficherToastErreur=(message)=>{
    
      toastError.current.show({severity:'error', summary: 'Echec', detail:message,  sticky: true});
  };
  const AfficherToastErreurPersonnalise=(message)=>{
    
    toastError.current.show({severity:'error', summary: 'Echec', sticky: true,
    content:(<div  style={{ flex: '1' }}>
            <div>
                <i className="pi pi-times-circle" style={{ fontSize: '2rem' }}></i>
                <div className="font-bold text-xl my-1" dangerouslySetInnerHTML={{ __html:  message }}/>
            </div>
    </div>)});
};

  const initFilters = () => {
    setFilters(lesfiltre);
    setGlobalFilterValue('');
  };
  

  const onCustomPage = (event) => {
      setFirst(event.first);
      setRows(event.rows);
  };
  const clearFilter = () => {
    initFilters();
  };
  const onGlobalFilterChange = (e) => {
    const value = e.target.value;
    let _filters = { ...lesfiltre };
    _filters['global'].value = value;
    setFilters(_filters);
    setGlobalFilterValue(value);
  };

  const onFilterChange = (e,col) => {
    const value = e.target.value;
    let _filters = { ...lesfiltre };
    _filters[col].value = value;
    setFilters(_filters);
  };

  const RowFilterTemplate = (col) => {
    return <InputText onChange={(e)=>onFilterChange(e,col)}  />;
  };

  const onContextMenu = (e) => {
    if(e.data.ouvrablePar)
    {
      if(md5(currentuser.civilite+currentuser.nom+currentuser.prenoms+e.data.reference).toUpperCase()===e.data.ouvrablePar)
        cm.current.show(e.originalEvent)
    }
    else
      cm.current.show(e.originalEvent)
  };

  const onSelectionChange=(e)=>{
    setSelectedRows(e.value);
  };

  const onContextMenuSelectionChange=(e)=>{
    setSelectedElement(e.value);
  };
 
  /* const handleOnhidePieceJointe=()=>{
    setVisibleAffichagePieceJointeWindow(false);
  }; */
  const handleOnhidePDFpWindow=()=>{
    setVisiblePDFWindow(false);
  };
   const handleOnhideAnnoterWindow=()=>{
    setVisibleAnnoterWindow(false);
    handleRechargement();
  };
  
  const handleOnhideHtmlTypeWindow=()=>{
    setVisibleHtmlTypeWindow(false);
  };
  const handleOnhideGenericWindow=()=>{
    setVisibleGenericWindow(false);
    setId(-1);
  };
  const handleOnhideEnvoiMaiWindow=()=>{
    setVisibleEnvoiMailWindow(false);
  };
  const handleOnhideChangementConteneur=()=>{
    setVisibleChangementConteneurWindow(false);
    setSelectedRows(null);
  };
  
  
  
 const handleOnVisualiserCourrierWindow=()=>{
    setVisibleVisualiserCourrierWindow(false);
    handleRechargement(typeCourrier_id);
    handleStat();
  };



  const handleOnhideCourrierArrivee=()=>{
    setVisibleCourrierArriveeForm(false);
    handleRechargement(typeCourrier_id);
  };

   const handleOnhideCourrierDepart=()=>{
    setVisibleCourrierDepartForm(false);
    handleRechargement(typeCourrier_id);
  };
 
  const handleOnhideAffectationCourrier=(idCollaborateurs,idGroupesCollaborateurs,valeur)=>{
    if(typeForm.endsWith("Confidentiel")){
      if(valeur && valeur.trim()!==""){
        idCollaborateur=idCollaborateurs;
        confirmDialog(toastCF,"Voulez-vous vraiment déléguer ce(s) courrier(s) confidentiels à ("+valeur+") ?",toggleDialog,"Delegation");
      }
    }
    else{
      if((idCollaborateurs || idGroupesCollaborateurs))
      {
        let url=URL_PREFIX+"gec/transfererCourriers?classe="+(typeForm.startsWith("MesArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart")+"&idUtilisateur="+ 
      currentuser.id+'&idCourriers='+ recupIds(selectedRows)+"&idGroupesCollaborateurs="+idGroupesCollaborateurs+
      "&idCollaborateurs="+idCollaborateurs;
      sendDataInfos(url,'');
     /*  handleRechargement(); */
      }
    }
    setVisibleAffectationCourrierWindow(false);
  };
 
  const handleOnhideAffichageWindow=()=>{
    setVisibleAffichageWindow(false);
    handleRechargement();
  };


 
  const renderHeader=GrilleHeaderCourrier(typeForm,colonnes,data,globalFilterValue,
    onGlobalFilterChange,clearFilter);
  const template = PaginatorTemplate;
  
  /* const statusDateCourrier = (rowData) => {
    
    return new Date(rowData.dateCourrier).toLocaleDateString();
  }
  const statusDateReception = (rowData) => {
    return new Date(rowData.dateReception).toLocaleDateString();
  } 
  const statusDateEcheance = (rowData) => {
    if(!rowData.dateEcheance)
      return ""
    return new Date(rowData.dateEcheance).toLocaleDateString();
  }*/

  const statusExpireDans = (rowData) => {

    const firstDate = new Date(TransformDate(rowData.dateEcheance));
    const secondDate = new Date() 
    const daysDiff = Math.round((secondDate.getTime() - firstDate.getTime()) / (1000 * 3600 * 24) )-1;

    if(daysDiff>0)
      return <span className={`demande-badge ${'rouge'}`}>EXPIRE</span>;
    else if(daysDiff===0)
      return <span className={`demande-badge ${'bleu'}`}>AUJOURD'HUI</span>;
    return Math.abs(daysDiff).toString()+" JOUR(S)";
  };

 

  const statusOuiNon = (rowData) => {
    if(rowData.cloture===0)
      return <span className={`demande-badge ${'vert'}`}>NON</span>;
    return <span className={`demande-badge ${'rouge'}`}>OUI</span>;
  };

  const statusAnnoter = (rowData) => {
    if(rowData.etat==="ANNOTE")
      return <span >{rowData.reference}</span>;
    /* return <span className={`demande-badge ${'orange'}`}>{rowData.reference} </span>; */
    return <span className={`demande-badge ${'orange'} p-overlay-badge` }  style={{width:"90%"}}>
      <span >{rowData.reference}</span>
      <Badge style={{fontSize:"8px", height: '20px'}}  value="N" severity="danger"></Badge>
      </span>;
  };
  
    return (
      <Dialog header={header} visible={visibilite} style={{ width: '95%',height:'95%'}} 
        onHide={handleOnhide} position="center" maximizable   contentStyle={{ height: '100%' }}>
        
        <Toast ref={toast} />
        <Toast ref={toastError} position="top-center" style={{width:"55%",fontSize:"20px"}}/>
        <Toast ref={toastCF} position="top-center" />

        {message&&<Confirm Titre={"Confirmation !"} Message={message} toggleDialog={toggleDialog} />}
        <ContextMenu style={{width:'35%',boxShadow: '3px 3px 3px 5px #0a94'}} model={contextmenuModel(selectedElement)}  
          ref={cm} onHide={() => setSelectedElement(null)}/>

        {visibleAffectationCourrierWindow&&<AffectationCourrierWindow header={titreFenetre}  visibilite={visibleAffectationCourrierWindow} 
           handleOnhide={handleOnhideAffectationCourrier}  currentuser={currentuser} typeAffectation={typeAffectation}/>}

        {visibleCourrierArriveeForm&&<FormCourrierArrivee  header={titreFenetre} visibilite={visibleCourrierArriveeForm}  handleOnhide={handleOnhideCourrierArrivee} 
        id={id}  currentuser={currentuser} modeFormulaire={modeFormulaire}  typeCourrier_id={typeCourrier_id}/>}

        {visibleCourrierDepartForm&&<FormCourrierDepart  header={titreFenetre} visibilite={visibleCourrierDepartForm}  handleOnhide={handleOnhideCourrierDepart} 
          id={id}  currentuser={currentuser} modeFormulaire={modeFormulaire}  typeCourrier_id={typeCourrier_id}/>}
        
        {visibleAffichageWindow&&<AffichageWindow urlAffichage={urlAffichage} typeAffichage={typeAffichage} header={titreFenetre} 
        visibilite={visibleAffichageWindow} handleOnhide={handleOnhideAffichageWindow} currentuser={currentuser} courrier={id} typeForm={typeForm}/>}

        
        {visibleChangementConteneurWindow&&<ChangementConteneurWindow documentids={recupIds(selectedRows)} currentuser={currentuser}
          handleOnhideChangementConteneur={handleOnhideChangementConteneur} visibilite={visibleChangementConteneurWindow} typeForm={typeForm}/>}

      
        {visibleGenericWindow&&<GenericWindow  header={titreFenetre} visibilite={visibleGenericWindow}  id={id} modeFormulaire={modeFormulaire}
        handleOnhide={handleOnhideGenericWindow} typeform={typeForm}  currentuser={currentuser} styleWindow={{ width: '95%'}}/>}
        
        {visiblePDFWindow&&<PdfQRCodeWindow header={titreFenetre} visibilite={visiblePDFWindow}  urlAffichage={urlAffichage}
        handleOnhide={handleOnhidePDFpWindow} styleWindow={{ width: '80%',height:'100%'}} formatAffichage="file"/>}

      
        {visibleAnnoterWindow&&<AnnoterCourrierWindow header={titreFenetre} visibilite={visibleAnnoterWindow} 
        handleOnhide={handleOnhideAnnoterWindow}  typeForm={typeForm}  currentuser={currentuser} id={id}/>}

        {visibleVisualiserCourrierWindow&&<VisualiserCourrierWindow header={titreFenetre} visibilite={visibleVisualiserCourrierWindow}  
        handleOnhide={handleOnVisualiserCourrierWindow}  typeForm={typeForm}  currentuser={currentuser} lecourrier={id} />}

        {visibleEnvoiMailWindow&&<EnvoiMailWindow header={titreFenetre} visibilite={visibleEnvoiMailWindow} 
        handleOnhide={handleOnhideEnvoiMaiWindow} styleWindow={{ width: '70%'}} typeForm={typeForm} 
         id={id}  currentuser={currentuser}/>}
        
        {visibleHtmlTypeWindow&&<HtmlTypeWindow header={titreFenetre} visibilite={visibleHtmlTypeWindow} handleOnhide={handleOnhideHtmlTypeWindow} html={html}/>}
        

        <DataTable value={data} dataKey="id" size="small" showGridlines stripedRows removableSort paginatorClassName="justify-content-end" 
          paginator paginatorPosition='top' paginatorTemplate={template} first={first} rows={rows} onPage={onCustomPage} className="mt-1" rowClassName="grille-row-affichage" 
          onContextMenu={onContextMenu}  contextMenuSelection={selectedElement}
          onContextMenuSelectionChange={onContextMenuSelectionChange}   /* scrollHeight="flex" */
          scrollable loading={loader} style={{fontWeight:"bold",fontSize:"15px", fontFamily:"CourierNew"}}
          selectionMode="multiple" dragSelection selectionPageOnly selection={selectedRows} onSelectionChange={onSelectionChange}
          filterDisplay="row" filters={filters} globalFilterFields={champfilterglobal}  header={renderHeader} responsiveLayout="scroll" emptyMessage="Aucun élément trouvé.">

              <Column  selectionMode="multiple" headerStyle={{width: '3em'}} style={{width: '3%'}}/>
              <Column header="N°" body={(_, { rowIndex }) => rowIndex + 1} style={{width: '4%'}}/>
              {colonnes.map((col)=>(
                <Column key={col.field} field={col.field} header={col.header} sortable  
                hidden={col.field==='id'||(col.field==='expire'&&(!["MesArriveeSuivi","MesDepartSuivi"].includes(typeForm)))} 
                style={col.style} body={(col.field==='cloture'?statusOuiNon:(col.field==='expire'?statusExpireDans:(col.field==='reference' && typeForm.startsWith("MesArrivee")?statusAnnoter:null)))}
                filter filterElement={RowFilterTemplate(col.field)} showFilterMenu={false}/>
              )
              )}
        </DataTable>
        
      </Dialog>
      
    );
}
 
export default AffichageCourrierWindow;
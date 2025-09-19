import React, { useState,useEffect,useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Toast } from 'primereact/toast';
import { Column } from 'primereact/column';
import { FilterMatchMode } from 'primereact/api';
import { ContextMenu } from 'primereact/contextmenu';
import { Dialog } from 'primereact/dialog';
import { confirmDialog,capitalizeFirstLetter } from '../config/mainFunctions';
import { PaginatorTemplate } from '../config/PaginatorTemplate';
import GrilleHeader from '../config/GrilleHeader';
import GetDataOnce from '../dal/GetDataOnce';
import {TypeDocument as InfosFr} from '../config/langue/fr';
import {TypeDocument as InfosEn} from "../config/langue/en";
import {TypeDocument as InfosPor} from "../config/langue/por";
import GenericWindow from './GenericWindow';
import SendFormData from '../dal/SendFormData';
import { URL_PREFIX } from '../config/url-prefix';
import { Button } from 'primereact/button';
import FormClasseur from '../formulaires/FormClasseur';
import PdfQRCodeWindow from './PdfQRCodeWindow';


const AffichageWindow = (props) => {
  const cm = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const toastCF = useRef(null);
  const toast = useRef(null); 
  const [first, setFirst] = useState(0);
  const [selectedElement, setSelectedElement] = useState(null);
  const [rows, setRows] = useState(10);
  const [laClasse, setLaClasse] = useState("");
  const[id,setId]=useState(-1);
  const [titreFenetre,setTitreFenetre]=useState("");
  const [visibleGenericWindow,setVisibleGenericWindow]=useState(false);
  const [visibleFormClasseur,setVisibleFormClasseur]=useState(false);
  const [champfilterglobal,setChampfilterglobal]=useState([]);
  const [colonnes,setColonnes]=useState([]);
  const [modeFormulaire,setModeFormulaire]=useState("N");
  const [globalFilterValue, setGlobalFilterValue] = useState('');
  const [visiblePDFWindow,setVisiblePDFWindow]=useState(false);
  const [styleFenetre,setStyleFenetre]=useState({ width: '800px'});
  const [styleWindow,setStyleWindow]=useState({ width: '550px'});
  const[urlAffichage,setUrlAffichage]=useState('');
  const [valeur,setValeur]=useState([]);
  const [visibleAffichageWindow,setVisibleAffichageWindow]=useState(false);
  
  const [filters, setFilters] = useState({'global': { value: null, matchMode: FilterMatchMode.CONTAINS } });
  const contextmenuModel=(element)=>
  {
    const menu=[ 
      {ordre:1,label: 'Lister le Contenu', icon: 'k-icon k-font-icon k-i-list-unordered', command: () => contenuConteneur(element)},
      {ordre:2,label: 'Modifier', icon: 'k-icon k-i-invert-colors', command: () => modifierEnregistrement(element)},
      {ordre:3,label: "Envoyer Aux Archives", icon: 'pi pi-directions', command: () => envoyerAuxArchives(element)}, 
      {ordre:4,label: 'Dupliquer', icon: 'k-icon k-i-invert-colors', command: () => dupliquerEnregistrement(element)}, 
      {ordre:5,label: 'Supprimer', icon: 'k-icon k-i-invert-colors', command: () => supprimerEnregistrement(element)}, 
      {ordre:6,label: 'Annuler le Transfert vers cette Personne', icon: 'k-icon k-i-invert-colors', command: () => annulerTransfert(element)},  
      {ordre:7,label: 'Retirer des instances de cette Personne', icon: 'pi pi-directions-alt', command: () => annulerInstance(element)},        
      {ordre:8,label: "Réception du Document", icon: 'pi pi-arrow-right', command: () => receptionDocument(element)},
    ]
      let filteredMenu=menu;
      if(props.typeAffichage==="Classeur"){
        filteredMenu=filteredMenu.filter(e=>![4,6,7,8].includes(e.ordre));
      };
      if(["lesConcernes"].includes(props.typeAffichage)){
        filteredMenu=filteredMenu.filter(e=>![1,2,3,4,5,8].includes(e.ordre));
      };
      if(["CourrierChezQui"].includes(props.typeAffichage)){
        filteredMenu=filteredMenu.filter(e=>![1,2,3,4,5,6,8].includes(e.ordre));
      };
      if(["demandes"].includes(props.typeAffichage)){
        filteredMenu=filteredMenu.filter(e=>![1,2,3,4,5,6,7].includes(e.ordre));
      };
     

      return filteredMenu;
  } 

  
  useEffect (()=>{
    switch(props.typeAffichage)
    {
      case 'droit': setChampfilterglobal(['libelle','menu','module']);
      setColonnes([{field: 'id', header: 'ID'},{field: 'libelle', header: 'Libellé'},{field: 'menu', header: 'Menu'},{field: 'module', header: 'Module'}]);
      break;
      case 'profil': 
      case 'groupe': 
      setChampfilterglobal(['nom','description']);
      setColonnes([{field: 'id', header: 'ID'},{field: 'nom', header: 'Nom'},{field: 'description', header: 'Description'}]);
      break;
      case 'compartiment': setChampfilterglobal(['code','description']);
      setColonnes([{field: 'id', header: 'ID'},{field: 'code', header: 'Code'},{field: 'prochainePositionLibre', header: 'Occupé'},
      {field: 'capacite', header: 'Capacité'},{field: 'description', header: 'Description'}]);
      break;
      case 'casier': setChampfilterglobal(['code','description']);
      setColonnes([{field: 'id', header: 'ID'},{field: 'code', header: 'Code'},
      {field: 'capacite', header: 'Capacité'},{field: 'description', header: 'Description'}]);
      break;
      case 'document': setChampfilterglobal(['nom', 'dateEnregistrement',  'dateDuDocument','motsCles','reference','titre']);
      setColonnes([{field: 'id', header: 'ID',style:{width:'1%'}},{field: 'reference', header: 'N° référence',style:{width:'1%'}},
      {field: 'nom', header: 'Nom',style:{minWidth:'1%'}},{field: 'titre', header: 'Titre',style:{minWidth:'45%'}},
      {field: 'dateEnregistrement', header: 'Date enregistrement',style:{minWidth:'7%'}},]);
      break;
      case 'CourrierChezQui': 
      case 'lesConcernes': 
      setChampfilterglobal(['nom','prenoms','appellation','derniereConnection']);
      setColonnes([{field: 'id', header: 'ID'},
      {field: 'nom', header: 'Nom',style:{minWidth:'30%'}},
      {field: 'prenoms', header: 'Prénoms',style:{minWidth:'40%'}},
      {field: 'appellation', header: 'Appellation',style:{minWidth:'10%'}},
      {field: 'derniereConnection', header: 'Derniere Connexion',style:{minWidth:'15%'}},]);
      setStyleFenetre({ width: '75%'});
      break;
      case 'listeCourrier':
      setChampfilterglobal(['enregistrePar','reference','objet','dateReception','expediteur']);
      if(props.classe==="liste_CourrierArrivee")
      setColonnes([{field: 'id', header: 'ID',style:{minWidth:'1%'}},
      {field: 'reference', header: 'N° référence',style:{minWidth:'15%'}},
      {field: 'objet', header: 'Objet',style:{minWidth:'30%'}},
      {field: 'dateReception', header: 'Date courrier',style:{minWidth:'15%'}},
      {field: 'expediteur', header: 'Expéditeur',style:{minWidth:'30%'}},
      {field: 'enregistrePar', header: 'Enregistre Par',style:{minWidth:'15%'}},
      {field: 'voir', header: '',style:{minWidth:'10px'}},
      ]);
      else 
      setColonnes([{field: 'id', header: 'ID',style:{minWidth:'1%'}},
        {field: 'reference', header: 'N° référence',style:{minWidth:'15%'}},
        {field: 'objet', header: 'Objet',style:{minWidth:'30%'}},
        {field: 'dateCourrier', header: 'Date courrier',style:{minWidth:'15%'}},
        {field: 'destinataire', header: 'Destinataire',style:{minWidth:'30%'}},
        {field: 'enregistrePar', header: 'Enregistre Par',style:{minWidth:'15%'}},
        {field: 'voir', header: '',style:{minWidth:'10px'}},
        ]);
        
      break;
      case 'courrierConteneur': 
      setChampfilterglobal(['reference', 'dateCourrier','expediteur','destinataire']);
      setColonnes([{field: 'id', header: 'ID',style:{minWidth:'1%'}},
      {field: 'reference', header: 'N° référence',style:{minWidth:'15%'}},
      {field: 'dateCourrier', header: 'Date courrier',style:{minWidth:'10%'}},
      {field: 'expediteur', header: 'Expéditeur',style:{minWidth:'35%'}},
      {field: 'destinataire', header: 'Destinataire',style:{minWidth:'35%'}},
      ]);
      break;
      case 'Classeur': 
      setChampfilterglobal(['code','leCasier','description']);
      setColonnes([{field: 'id', header: 'ID'},
      {field: 'code', header: 'Code',style:{minWidth:'20%'}},
      {field: 'leCasier', header: 'Localisation',style:{minWidth:'30%'}},
      {field: 'description', header: 'Description',style:{minWidth:'40%'}},]);
      setStyleFenetre({ width: '70%'});
      setLaClasse("gec.Cconteneur");
      break;
      case 'utilisateur': setChampfilterglobal(['nom', 'prenoms', 'login', 'email']);
      setColonnes([{field: 'id', header: 'ID'},{field: 'nom', header: 'Nom'},{field: 'prenoms', header: 'Prénoms'},{field: 'login', header: 'login'},
        {field: 'email', header: 'email'}]);
      break;
      case 'demandes': setChampfilterglobal(['requerant','titreDocument','dateDemande','dateReceptionDocument','dateRetourDocument','statutDemande']);
      setColonnes([
        {field: 'id', header: 'ID',style:{minWidth:'1%'}},
        {field: 'requerant', header:"Requérant",style:{minWidth:'15%'}},
        {field: 'titreDocument', header: 'Titre Document',style:{minWidth:'25%'}},
        {field: 'dateDemande', header: 'Date Demande',style:{minWidth:'15%'}},
        {field: 'dateReceptionDocument', header: 'Date Réception',style:{minWidth:'15%'}},
        {field: 'dateRetourDocument', header: 'Date Retour',style:{minWidth:'15%'}},
        {field: 'statutDemande', header: 'Statut',style:{minWidth:'10%'}},
      ]);
      break;
      default:
        break;
    }
  },[props.typeAffichage,texteValues.code,texteValues.nom,props.classe]);

  //const valeur=null;


  useEffect (()=>{
    GetDataOnce(props.urlAffichage).then((r)=>{
      if(["CourrierChezQui","Classeur","listeCourrier","demandes",
        "courrierConteneur","lesConcernes","CourrierConfidentiel",'compartiment',"casier"].includes(props.typeAffichage)){
        setValeur(r.data)
      }
      else
        setValeur(r)
    }) 
  },[props.urlAffichage,props.typeAffichage]); 

  const getInfos=()=>{
    GetDataOnce(props.urlAffichage).then((r)=>{
      if(["CourrierChezQui","Classeur","listeCourrier","demandes"
        ,"courrierConteneur","lesConcernes","CourrierConfidentiel",'compartiment',"casier"].includes(props.typeAffichage)){
        setValeur(r.data)
      }
      else
        setValeur(r)
    }) 
  };
 
  const modifierEnregistrement =(element) =>  {
    if(props.typeAffichage==="Classeur"){
      setVisibleFormClasseur(true);
    }
    else{
      setVisibleGenericWindow(true);
      setTitreFenetre("Modification ");
    }
    setModeFormulaire("U");
    setId(element.id);
  };

  const contenuConteneur = (element)=>  {

    setUrlAffichage(URL_PREFIX+"gec/getContenuCconteneur?id="+element.id);
    setTitreFenetre('LES COURRIER DU CLASSEUR N° : '+element.code);
    setVisibleAffichageWindow(true);
  };

  const envoyerAuxArchives=  (element) => {
    setId(element.id);
    confirmDialog(toastCF,"Voulez-vous vraiment envoyer le classeur ("+element.code+")  aux archives ?",toggleDialog,"envoi archive");
  };
  
  const annulerTransfert=  (element) => {
    if(props.courrier.trace.includes(element.id+":"+props.currentuser.id+":")){
      setId(element.id);
      confirmDialog(toastCF,"Voulez-vous vraiment annuler le transfert vers ("+element.nom+") ?",toggleDialog,"Annulation");
    }
    else{
      toast.current.show({severity:'error', summary: 'Echec', detail:"Attention ! Seul l'auteur de ce transfert peut l'annuler.", life: 3000});
    }
    
  };

  const annulerInstance=  (element) => {
    if(props.courrier.trace.includes(element.id+":"+props.currentuser.id+":")){
      setId(element.id);
      confirmDialog(toastCF,"Voulez-vous vraiment retirer des instances de ("+element.nom+") ?",toggleDialog,"retrait");
    }
    else{
      toast.current.show({severity:'error', summary: 'Echec', detail:"Attention ! Seul l'auteur de ce transfert peut l'annuler.", life: 3000});
    }
    
  };
  
  const supprimerEnregistrement  =(element) => {
    confirmDialog(toastCF,"Voulez-vous vraiment supprimer cet enregistrement ?",toggleDialog,"suppression");
  };

  const dupliquerEnregistrement = (element)=>  {
    setVisibleGenericWindow(true);
    setTitreFenetre("Duplication ");
    setModeFormulaire("D");
    setId(element.id);
  };

  const afficherCourrier=(element)=>{
    setUrlAffichage(URL_PREFIX+'ged/telechargerLeCourrier?nom='+element.url+".pdf&"+
    "id="+element.id+"&classe="+((props.classe==="liste_CourrierArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart")+"&lastUserId="+props.currentuser.id)
    setVisiblePDFWindow(true);
    setTitreFenetre("COURRIER N° : "+element.reference);
  };

  const receptionDocument = (element) => {
    if(element.statutDemande==="EXECUTEE")
    {
      confirmDialog(toastCF,"Avez-vous vraiment réceptioné le document physique ?",toggleDialog,"reception document");
    }
    else
    {
      toast.current.show({severity:'error', summary: 'Echec', detail:"Attention! Cette demande n'est pas encore exécutée.", life: 3000});
    }  
  };



  const initFilters = () => {
    setFilters({'global': { value: null, matchMode: FilterMatchMode.CONTAINS }});
    setGlobalFilterValue('');
  };
  
  const toggleDialog = (choix,typeConfirme) => {
    if(choix==='oui')
    {
      var formData = new FormData();
      var url='';
      if(typeConfirme==="suppression")
      {
        formData.append("ids", selectedElement.id);
        formData.append("classe", laClasse);
        formData.append("lastUserId", props.currentuser.id.toString());
        url=URL_PREFIX+'generic/supprimer';
      }
      else if(typeConfirme==="envoi archive")
      {
        formData.append("id", selectedElement.id);
        formData.append("classe", "gec.Cconteneur");
        formData.append("etat", "INTERMEDIAIRE");
        formData.append("casier_id", selectedElement.casier_id);
        formData.append("lastUserId", props.currentuser.id.toString());
        url=URL_PREFIX+'generic/modifier';
      }
      else if(typeConfirme==="Annulation")
      {
        let distinction=props.courrier.trace.split(selectedElement.id+":"+props.currentuser.id+":")[1].split("</font>")[0];
        url=URL_PREFIX+'gec/annulerTransfertCourrier?classe='+(props.typeForm.startsWith("MesArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart")+
        '&distinction='+distinction+'&idCourrier='+ props.courrier.id+
        '&idUtilisateur='+  selectedElement.id+'&lastUserId='+ props.currentuser.id.toString();
       
      }
      else if(typeConfirme==="retrait")
      {
        url=URL_PREFIX+"gec/retirerCourriers?classe="+(props.typeForm.startsWith("MesArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart")+"&idUtilisateur="+
        props.currentuser.id.toString()+'&idConcerne='+selectedElement.id +'&idCourriers='+ props.courrier.id;
        /* sendDataInfos(url,''); */
      }
      else if(typeConfirme==="reception document")
      {
          url=URL_PREFIX+'ged/receptionDocument?demandeId='+ selectedElement.id+'&documentId='+selectedElement.document_id+'&requerantId='+ selectedElement.requerant_id;
      }
      sendFormInfos(url,formData,typeConfirme);
    }
    toastCF.current.clear();
  };

 /*  const result=SendFormData(url,formData);
      const reponse=()=>{
        result.then((r)=>{
          if(r.success)
          {
              toast.current.show({severity:'success', summary: 'Success', detail:typeConfirme+' effectuée avec succès', life: 3000});
              getInfos();
          }
          else
            toast.current.show({severity:'error', summary: 'Echec', detail:'Echec de '+typeConfirme+' !', life: 3000});
          })
      }
      reponse(); */
   
const sendFormInfos=(url,formData,typeConfirme)=>{
    SendFormData(url,formData).then((r)=>{
      if(r.success){
        toast.current.show({severity:'success', summary: 'Success', detail:typeConfirme+' effectuée avec succès', life: 3000});
        getInfos();
      }
      else
      toast.current.show({severity:'error', summary: 'Echec', detail:'Echec de '+typeConfirme+' !', life: 3000});
    }) 
  };
        
  const sendDataInfos=(url,message)=>{
    GetDataOnce(url).then((r)=>{
      if(r.success){
        toast.current.show({severity:'success', summary: 'Success', detail:(message?message:r.message), life: 3000});
      }
      else
        toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
    }) 
  };

  const onCustomPage = (event) => {
      setFirst(event.first);
      setRows(event.rows);
  }
  const clearFilter = () => {
    initFilters();
  }
   const onGlobalFilterChange = (e) => {
    const value = e.target.value;
    let _filters = { ...filters };
    _filters['global'].value = value;
    setFilters(_filters);
    setGlobalFilterValue(value);
  }

  const onContextMenu = (e) => {
    if(["lesConcernes","Classeur","CourrierChezQui","demandes"].includes(props.typeAffichage))
      cm.current.show(e.originalEvent)
  }

  const handleAjoutClasseur=()=>{
    setVisibleFormClasseur(true);
    setId(-1);
  };

  const handleOnhideGenericWindow=()=>{
    setVisibleGenericWindow(false); 
  };

  const handleOnhideFormClasseurWindow=()=>{
    setVisibleFormClasseur(false);
    getInfos();
  };

  const handleOnhidePDFpWindow=()=>{
    setVisiblePDFWindow(false);
  }

  const handleOnhideAffichageWindow=()=>{
    setVisibleAffichageWindow(false);
  };
 
 
  const renderHeader=GrilleHeader(props.typeAffichage,colonnes,valeur,globalFilterValue,onGlobalFilterChange,clearFilter);
  const template = PaginatorTemplate;

  const headerElement = (
    <div >
        <span style={{ float:"left",fontSize:"20px",marginLeft:'5px',fontFamily:"Courrier New",color:"#AD522D"}}>{props.header}</span>
        {props.typeAffichage==="Classeur"&&<Button onClick={handleAjoutClasseur} className="p-button-sm p-button-text" label="Nouveau Classeur" 
        icon="pi pi-plus-circle" style={{width:'180px', float:"right",fontSize:"16px",
        marginRight:'20px',backgroundColor:"#AD522D",fontFamily:"Courrier New",color:"#FFFFFF",fontWeight:"bold"}}/> }
    </div>
    );

    const gridButton = (rowData) => {
      return <Button type="button" icon='pi pi-eye' className="p-button-sm p-button-text" style={{backgroundColor:"#AD522D",color:"#FFFFFF"}} onClick={() => afficherCourrier(rowData)} />;
    };

  
  
    return (
      <Dialog header={headerElement} visible={props.visibilite} style={props.styleWindow} 
        onHide={props.handleOnhide} position="top"  modal  contentStyle={{ height: '100%' }}>
        <Toast ref={toastCF} position="top-center" />
        <Toast ref={toast} />
        <ContextMenu style={{width:'35%',boxShadow: '3px 3px 3px 5px #0a94'}} model={contextmenuModel(selectedElement)}  
          ref={cm} onHide={() => setSelectedElement(null)}/>

        {visibleAffichageWindow&&<AffichageWindow urlAffichage={urlAffichage} typeAffichage={"courrierConteneur"} header={titreFenetre} 
         visibilite={visibleAffichageWindow} handleOnhide={handleOnhideAffichageWindow} currentuser={props.currentuser} styleWindow={{ width: '70%',height:'80%'}}/>}

        {visibleFormClasseur&&<FormClasseur id={id} currentuser={props.currentuser}  visibilite={visibleFormClasseur}  
          handleOnhide={handleOnhideFormClasseurWindow}  modeFormulaire={modeFormulaire}  />}
        
        {visiblePDFWindow&&<PdfQRCodeWindow header={titreFenetre} visibilite={visiblePDFWindow}  urlAffichage={urlAffichage}
        handleOnhide={handleOnhidePDFpWindow} styleWindow={{ width: '85%',height:'100%'}} formatAffichage="file"/>}
        
        
        <GenericWindow  header={titreFenetre} visibilite={visibleGenericWindow}  id={id} modeFormulaire={modeFormulaire}
        handleOnhide={handleOnhideGenericWindow} typeform={capitalizeFirstLetter(props.typeAffichage)}  currentuser={props.currentuser} styleWindow={styleWindow}/>

        <div className="card">
          <DataTable value={valeur} dataKey="id" size="small" stripedRows showGridlines
           paginatorClassName="justify-content-end" removableSort
           paginator paginatorPosition='top' paginatorTemplate={template} first={first} rows={rows} onPage={onCustomPage} className="mt-1" rowClassName="grille-row-affichage" 
           onContextMenu={onContextMenu} contextMenuSelection={selectedElement}
           onContextMenuSelectionChange={e => setSelectedElement(e.value)} selectionMode="single" 
           selection={selectedElement} onSelectionChange={e => setSelectedElement(e.value)}
            filters={filters} globalFilterFields={champfilterglobal}  header={renderHeader} responsiveLayout="scroll" emptyMessage="Aucun élément trouvé.">

              <Column header="N°" body={(_, { rowIndex }) => rowIndex + 1} style={{width: '5%'}}/>
              {
                colonnes.map((col)=>(
                  <Column key={col.field} field={col.field} header={col.header} style={col.style} sortable
                  hidden={col.field==='id'} body={col.field==='voir'?gridButton:null}/>
                )
                )
              }
          </DataTable>
        </div>
      </Dialog>
      
    );
}
 
export default AffichageWindow;
import React, { useState,useEffect,useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Toast } from 'primereact/toast';
import { FilterMatchMode } from 'primereact/api';
import { ContextMenu } from 'primereact/contextmenu';
import { Dialog } from 'primereact/dialog';
import { PaginatorTemplateDocument } from '../../config/PaginatorTemplate';
import Confirm from '../../dialogs/Confirm';
import PdfQRCodeWindow from '../../dialogs/PdfQRCodeWindow';
import SendData from "../../dal/SendData";
import HtmlTypeWindow from '../../dialogs/HtmlTypeWindow';
import GenericWindow from '../../dialogs/GenericWindow';
import GetDataOnce from '../../dal/GetDataOnce';
import { URL_PREFIX } from '../../config/url-prefix';
import { confirmDialog, confirmDialogData } from '../../config/mainFunctions';
import GrilleHeaderDocument from '../../config/GrilleHeaderDocument';
import JoindrePieceWindow from '../../dialogs/JoindrePieceWindow';
import { InputText } from 'primereact/inputtext';
import GetDataOnceLazy from '../../dal/GetDataOnceLazy';
import ChangementConteneurDocumentWindow from '../../dialogs/ChangementConteneurDocumentWindow';
import SendFormData from '../../dal/SendFormData';

const Documents = ({currentuser,typeDoc,visibilite,handleOnhide,urlAffichageDocument}) => {
  
  const cm = useRef(null);
  const toast = useRef(null);
  const toastError = useRef(null);
  const toastCF = useRef(null);
  const [first, setFirst] = useState(0);
  const[id,setId]=useState(-1);
  const [loader,setLoader]=useState(false);
  const [visiblePDFWindow,setVisiblePDFWindow]=useState(false);
  const [visibleJoindrePieceWindow,setVisibleJoindrePieceWindow]=useState(false);
  const [visibleHtmlTypeWindow,setVisibleHtmlTypeWindow]=useState(false);
  const [visibleGenericWindow,setVisibleGenericWindow]=useState(false);
  const [visibleChangementConteneurWindow,setVisibleChangementConteneurWindow]=useState(false);
  const [selectedElement, setSelectedElement] = useState(null);
  const [selectedRows, setSelectedRows] = useState(null);
  const [rows, setRows] = useState(100);
  const [titreFenetre,setTitreFenetre]=useState("");
  const [typeConfirme,setTypeConfirme]=useState("");
  const[classe,setClasse]=useState('');
  const[message,setMessage]=useState('');
  const [html,setHtml]=useState('');
  const[urlAffichage,setUrlAffichage]=useState('');
  const [Url,setUrl]=useState(urlAffichageDocument);
  const [valeur,setValeur]=useState([]);
  const [totalRecords, setTotalRecords] = useState(0); 
  const [selectAll, setSelectAll] = useState(false);

  const champfilterglobal=['nom', 'dateEnregistrement', 'dateDuDocument','motsCles','titre'];
  const [colonnes]=useState([{field: 'id', header: 'ID',style:{minWidth:'1%'}},
  {field: 'sousTypeDocument_id', header: 'Sous-type document',style:{minWidth:'1%'}},
  {field: 'reference', header: 'N° référence',style:{minWidth:'1%'}},
  {field: 'dateDuDocument', header: 'Date document',style:{minWidth:'15%'}},
  {field: 'titre', header: 'Titre',style:{minWidth:'40%'}},
  {field: 'nom', header: 'Nom',style:{minWidth:'1%'}},
  {field: 'motsCles', header: 'Description',style:{minWidth:'36%'}},
  {field: 'dateEnregistrement', header: 'Date enregistrement',style:{minWidth:'1%'}},
 
  ]);
  const initialFilter={'global': { value: null, matchMode: FilterMatchMode.CONTAINS },
        'dateEnregistrement': { value: null, matchMode: FilterMatchMode.CONTAINS },
        'dateDuDocument': { value: null, matchMode: FilterMatchMode.CONTAINS },
        'titre': { value: null, matchMode: FilterMatchMode.CONTAINS },
        'motsCles': { value: null, matchMode: FilterMatchMode.CONTAINS },
        'nom': { value: null, matchMode: FilterMatchMode.CONTAINS }};
  
  const [lazyState, setlazyState] = useState({
          first: 0,
          rows: 100,
          page: 1,
          sortField: null,
          sortOrder: null,
          filters: initialFilter 
      });


  const [filters, setFilters] = useState(initialFilter);
  
  const initFilters = () => {
    setFilters(initialFilter);
  };

  
  


  const contextmenuModel=(element)=>
  {
      return [ 
      {label: 'Visualiser', icon: 'k-icon k-i-toggle-full-screen-mode', command: () => afficherDocument(element)},
      {label: 'Alerter les utilisateurs pouvant consulter ce document', icon: 'k-icon k-i-email', command: () => alerterUtilisateur(element)},
      {label: 'Changer de contenteur à ce(s) document(s)', icon: 'k-icon k-i-layout-1-by-4', command: () => changerConteneur(element)},
      {label: 'Joindre des documents additifs à ce document', icon: 'k-icon k-i-layout-1-by-4', command: () => joindreDoucment(element)},
      {label: 'Demander le document physique', icon: 'k-icon k-i-file', command: () => demandeDocument(element,element.nom,'Droit')},
      {label: 'Historique des actions sur le document', icon: 'k-icon k-i-calendar-date', command: () => historiqueDocument(element,element.nom,'utilisateur')},
      {label: 'Information d\'archivage du document', icon: 'k-icon k-i-information', command: () => infosAffichage(element)},
      {label: 'Modifier les informations relatives au document', icon: 'k-icon k-i-change-manually', command: () => modifierDoucment(element)},
      {label: 'Supprimer ce(ces) document(s)', icon: 'k-icon k-i-delete', command: () => supprimerDocument(element)}
      ]
  } ;
  
 
 

  useEffect (()=>{
    GetDataOnceLazy(Url, lazyState).then((r)=>{
      if(r.data){
          setValeur(r.data);
          setTotalRecords(r.total);
         /*  initFilters(); */
      }
    }) 
  },[Url,lazyState]); 
  


  const afficherDocument=(element)=>{
    setUrlAffichage(URL_PREFIX+'ged/telechargerDocument?nom='+element.url);
    setVisiblePDFWindow(true);
    setTitreFenetre("AFFICHAGE DU DOCUMENT");
  };

  const alerterUtilisateur=(element)=>{
    setTypeConfirme("Alert");
    SendData(URL_PREFIX+'ged/alerterUtilisateursDocument?id='+element.id)
    .then((r)=>{AfficherToast(r,typeConfirme)});
  };
  const changerConteneur=(element)=>{
    if(selectedRows){
      confirmDialog(toastCF,"Voulez-vous vraiment changer de conteneur à ce(ces) document(s) ?",toggleDialog,"Changement conteneur");
     
      /* setMessage("Voulez-vous vraiment changer de conteneur à ce(ces) document(s) ?"); */
      
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun document. ");
    }
  };

  const joindreDoucment=(element)=>{
    setVisibleJoindrePieceWindow(true);
    setClasse('ged.Document');
    setId(element.id); 
  };
  const demandeDocument=(element)=>{
    //setTypeConfirme("Demande");
    setId(element.id);
   
    confirmDialogData(toastCF,"Voulez-vous vraiment demander le document physique ("+element.reference+") ?",toggleDialog,"Demande",element);
    //setMessage("Voulez-vous vraiment demander le document physique ("+element.reference+") ?");
  };
 
  const historiqueDocument=(element)=>{
    setHtml(element.trace);
    setVisibleHtmlTypeWindow(true);
    setTitreFenetre("HISTORIQUE DES ACTIONS EFFECTUEES SUR LE DOCUMENT");
    //setId(element.id);
  };
  const infosAffichage=(element)=>{
    SendData(URL_PREFIX+'ged/getInfosConteneur?id='+element.conteneur_id)
    .then((r)=>{
      setHtml( r.conteneur+r.salle+r.meuble+r.etagere+r.compartiment+r.position+'###'+r.formtatQRCode);
      setVisibleHtmlTypeWindow(true);
      setTitreFenetre("INFORMATION D'ARCHIVAGE DU DOCUMENT");
    });
  };
  const modifierDoucment=(element)=>{
    setUrlAffichage(URL_PREFIX+'ged/telechargerDocument?nom='+element.url);
    setVisibleGenericWindow(true);
    setTitreFenetre("MODIFICATION DU DOCUMENT : "+element.reference);
    setId(element); //ici id prend tout le document qui est element
  };
  const supprimerDocument=(element)=>{
    if(selectedRows){
    confirmDialog(toastCF,"Voulez-vous vraiment supprimer "+(selectedRows.length>1?'ces '+selectedRows.length:'ce')+" document(s) ?",toggleDialog,"Suppression");
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun document. ");
    }
  };

  const toggleDialog = (choix,typeConfirme,element) => {
    if(choix==='oui')
    {
      var formData = new FormData();
      let urlMail='';
      let urlSaveDemande='';
      let infosToSend={};
      
      let urlCheckDemande=URL_PREFIX+'generic/getElements?maitre=ged.Document&maitreId='+element.id+'&details=demandes';
      switch(typeConfirme)
      {
        case "Demande":
         
          setLoader(true);
          formData.append("classe", "ged.Demande");
          formData.append("document_id", element.id);
          formData.append("requerant_id",currentuser.id);
          formData.append("requerant_id",currentuser.id);
          formData.append("dateRetourDocument",'...');
          formData.append("dateReceptionDocument",'...');
          formData.append("lastUserId", currentuser.id);
          
         
          urlMail=URL_PREFIX+'ged/repondreDemandeDocument?documentId='+element.id+'&utilisateurId='+currentuser.id;
          urlSaveDemande=URL_PREFIX+'generic/ajouter';
          GetDataOnce(urlCheckDemande).then((rD)=>{//on vérifie si une demande non exécuté du meme utilisateur existe deja
            //if(rD.length>0){
              if(!rD.filter((dmd)=>((dmd.utilisateur===currentuser.id)&&(dmd.statutDemande==='NON EXECUTEE')))
              .length>0){//si ce n'est pas le cas, on envoie la demande
                sendFormInfos(urlSaveDemande,formData,typeConfirme)
                
              }
              else{
                setLoader(false);
                toast.current.show({severity:'error', summary: 'Echec', detail:' Vous avez déjà une demande en cours pour ce document!', life: 3000});
              }
            //}
          });
          break;
        case "Suppression":
          let urlSupression=URL_PREFIX+'generic/supprimer';
          infosToSend={ids:recupIds(selectedRows),classe:'ged.Document',lastUserId:currentuser.id};
          SendData(urlSupression,infosToSend).then((rS)=>{//envoie 
            AfficherToast(rS,typeConfirme);
            setUrl(Url+"&");
          }); 
          break;
        case "Changement conteneur":
          setVisibleChangementConteneurWindow(true);
          break;
        default:
          break;
      }
    }
    toastCF.current.clear();
    setMessage('');
  };

  function recupIds(Rows){
    let ids="";
    if(Rows){
      Rows.forEach(element => {
        ids+=element.id.toString()+',';
      });
    }
    return ids.slice(0, -1);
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
const sendFormInfos=(url,formData,message)=>{
  SendFormData(url,formData).then((r)=>{
    if(r.success){
      toast.current.show({severity:'success', summary: 'Success', detail:(message?message:r.message), life: 3000});
      setLoader(false);
    }
    else
      toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
  }) 
};


 
const onPage = (event) => {
  setlazyState(event);
};

const onSort = (event) => {
  setlazyState(event);
};


const onSelectionChange = (event) => {
  const value = event.value;

  setSelectedRows(value);
  setSelectAll(value.length === totalRecords);
};

const onSelectAllChange = (event) => {
  const selectAll = event.checked;
  if (selectAll) {
      GetDataOnceLazy(Url).then((r)=>{
        if(r.data){
            setSelectedRows(r.data);
            setSelectAll(true);
        }
      });
  } else {
      setSelectedRows([]);
      setSelectAll(false);
  }
};

 //************************** 

 
  const clearFilter = () => {
    initFilters();
  };

  const onGlobalFilterEnter= (e) => {
    let val=e.target.value;
    setUrl(urlAffichageDocument.replace("lister","listerOr")+"&dateEnregistrement="+val+"&motsCles="+val+"&nom="+val+
    "&titre="+val+"&dateDuDocument="+val+"&reference="+val+"&");
  };

 

  const onFilterEnter= (e,col) => {
    setUrl(urlAffichageDocument +"&"+col+"=navrcf"+e.target.value+"&");
  }

  const RowFilterTemplate = (col) => {
    return <InputText  onKeyDown={(e)=>{if(e.key==="Enter"){onFilterEnter(e,col)}}} />;
  };

  const rowClass = (data) => {
    return {
        'bg-blue-100': data.physique === 0,
    };
};

  const onContextMenuSelectionChange=(e)=>{
    setSelectedElement(e.value);
  }
 
  const handleOnhidePDFpWindow=()=>{
    setVisiblePDFWindow(false);
  }
  const handleOnhideHtmlTypeWindow=()=>{
    setVisibleHtmlTypeWindow(false);
  }
  const handleOnhideGenericWindow=()=>{
    setVisibleGenericWindow(false);
    setUrl(Url+"&");
    setId(-1);
  };
  const handleOnhideChangementConteneur=()=>{
    setVisibleChangementConteneurWindow(false);
    setUrl(Url+"&");
    setSelectedRows(null);
  };
  const handleOnhideJoindrePiece=()=>{
    setVisibleJoindrePieceWindow(false);
  };

  const styleMotsCles = (rowData) => {
    return <span  className="row-datatable">{rowData.motsCles}</span>;
  };
  




 
  const renderHeader=GrilleHeaderDocument(valeur,colonnes,onGlobalFilterEnter,clearFilter);
  const template = PaginatorTemplateDocument;

  
  
    return (
      <Dialog header={"RECHERCHE DANS "+typeDoc.nom} visible={visibilite} style={{ width: '95%', height:'100%'}} 
        onHide={handleOnhide} position="top" maximizable   contentStyle={{ height: '100%' }}>
        <Toast ref={toast} />
        <Toast ref={toastError} position="top-center" style={{width:"50%",fontSize:"20px"}}/>
        <Toast ref={toastCF} position="top-center" />

        {message&&<Confirm Titre={"Confirmation !"} Message={message} toggleDialog={toggleDialog} />}

        <ContextMenu style={{width:'35%',boxShadow: '3px 3px 3px 5px #0a94'}} model={contextmenuModel(selectedElement)}  
          ref={cm} onHide={() => setSelectedElement(null)}/>
        
        {visibleChangementConteneurWindow&&<ChangementConteneurDocumentWindow documentids={recupIds(selectedRows)} currentuser={currentuser}
          handleOnhideChangementConteneur={handleOnhideChangementConteneur} visibilite={visibleChangementConteneurWindow} 
          classe="ged.Document" />}

        {visibleJoindrePieceWindow&&<JoindrePieceWindow  id={id} handleOnhide={handleOnhideJoindrePiece} visibilite={visibleJoindrePieceWindow}
        classe={classe} currentuser={currentuser}/>}

        {visibleGenericWindow&&<GenericWindow  header={titreFenetre} visibilite={visibleGenericWindow} handleOnhide={handleOnhideGenericWindow} 
         typeform="Update-Document" id={id} currentuser={currentuser} modeFormulaire="U" styleWindow={{ width: '95%'}}/>}
        
        {visiblePDFWindow&&<PdfQRCodeWindow header={titreFenetre} visibilite={visiblePDFWindow}  urlAffichage={urlAffichage}
        handleOnhide={handleOnhidePDFpWindow} styleWindow={{ width: '80%',height:'100%'}} formatAffichage="file"/>}
        
        {visibleHtmlTypeWindow&&<HtmlTypeWindow header={titreFenetre} visibilite={visibleHtmlTypeWindow} handleOnhide={handleOnhideHtmlTypeWindow} html={html}/>}
        <div className="doc-datatable">
          <DataTable value={valeur} dataKey="id" size="small" showGridlines stripedRows removableSort paginatorClassName="justify-content-end" 
          paginator paginatorPosition='top' paginatorTemplate={template} lazy first={lazyState.first} rows={lazyState.rows} totalRecords={totalRecords}
          onPage={onPage} onSort={onSort}   sortOrder={lazyState.sortOrder}  sortField={lazyState.sortField}
          className="mt-1" rowClassName={rowClass}  responsiveLayout="scroll" 
          onContextMenu={e => cm.current.show(e.originalEvent)}  contextMenuSelection={selectedElement} onContextMenuSelectionChange={onContextMenuSelectionChange}   
          scrollable  loading={loader} style={{fontWeight:"bold",fontSize:"15px", fontFamily:"CourierNew"}}
          selectionMode="multiple" dragSelection selectionPageOnly selection={selectedRows} onSelectionChange={onSelectionChange}
           selectAll={selectAll} onSelectAllChange={onSelectAllChange}
          filterDisplay="row" filters={filters} globalFilterFields={champfilterglobal}  header={renderHeader}  emptyMessage="Aucun élément trouvé.">

              <Column  selectionMode="multiple" headerStyle={{width: '3em'}} style={{width: '5%'}} />
              <Column header="N°" body={(_, { rowIndex }) => rowIndex + 1} style={{width: '3%'}}/>
              {colonnes.map((col)=>(
                <Column key={col.field} field={col.field} header={col.header}  sortable showFilterMenu={false}
                filter filterElement={RowFilterTemplate(col.field)} hidden={col.field==='id'||col.field==='sousTypeDocument_id' 
                ||col.field==='dateEnregistrement'||col.field==='reference'||col.field==='nom'} style={col.style}
                body={col.field==='motsCles'?styleMotsCles:null} />
              )
              )}
          </DataTable>
        </div>
      </Dialog>
      
    ); 
}
 
export default Documents;
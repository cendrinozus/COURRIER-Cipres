import React, { useState,useEffect ,useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Toast } from 'primereact/toast';
import { FilterMatchMode } from 'primereact/api';
import { Dialog } from 'primereact/dialog';
import { ContextMenu } from 'primereact/contextmenu';
import { PaginatorTemplate } from '../config/PaginatorTemplate';
import { URL_PREFIX } from '../config/url-prefix';
import { confirmDialog } from '../config/mainFunctions';
import GetDataOnce from '../dal/GetDataOnce';
import GrilleHeader from '../config/GrilleHeader';
import HtmlTypeWindow from './HtmlTypeWindow';
import Confirm from './Confirm';
import { recupIds } from '../config/mainFunctions';
import ReconditionWindow from './ReconditionWindow';
import AffichagePiecesJointeWindow from './AffichagePiecesJointeWindow';
import VisualiserCourrierWindow from './VisualiserCourrierWindow';

const AffichageContenuConteneurWindow = ({header,visibilite,handleOnhide,currentuser,id}) => {   
   
  const cm = useRef(null);
  const toast = useRef(null);
  const toastError = useRef(null);
  const toastCF = useRef(null);
  const [first, setFirst] = useState(0);
  const[leCourrier,setLeCourrier]=useState(-1);
  const UrlContenuClasseur=URL_PREFIX+'gec/getContenuCconteneur?id='+id;
  const [selectedElement, setSelectedElement] = useState(null);
  const [selectedRows, setSelectedRows] = useState(null);
  const [rows, setRows] = useState(10);
  const [titreFenetre,setTitreFenetre]=useState("");
  const styleFenetre={ width: '80%'};
  const[urlAffichage,setUrlAffichage]=useState('');
  const [visibleVisualiserCourrierWindow,setVisibleVisualiserCourrierWindow]=useState(false);
  const [visibleHtmlTypeWindow,setVisibleHtmlTypeWindow]=useState(false);
  const [visibleReconditionWindow,setVisibleReconditionWindow]=useState(false);
  const [visibleAffichagePieceJointeWindow,setVisibleAffichagePieceJointeWindow]=useState(false);
  const [courriers,setCourriers]=useState([]);
  const [globalFilterValue, setGlobalFilterValue] = useState('');
  const [html,setHtml]=useState('');
  const [message,setMessage]=useState('');
  const [typeForm, setTypeForm]=useState("MesArrivee");

  const champfilterglobal=['reference', 'destinataire', 'objet','dateCourrier'];
  const colonnes=[{field: 'id', header: 'ID',style:{width:'1%'}},
  {field: 'reference', header: 'N° référence',style:{minWidth:'20%'}},
  {field: 'objet', header: 'Objet',style:{minWidth:'45%'}},
  {field: 'expediteur', header: 'Provenance',style:{minWidth:'15%'}},
  {field: 'destinataire', header: 'Destinataire',style:{minWidth:'15%'}}
  ,{field: 'dateCourrier', header: 'Date courrier',style:{minWidth:'10%'}},];

  const [filters, setFilters] = useState({'global': { value: null, matchMode: FilterMatchMode.CONTAINS },});
  const contextmenuModel=(element)=>
  {
      return [ 
        {label: 'Visualiser', icon: 'k-icon k-i-toggle-full-screen-mode', command: () => afficherDocument(element)},
        {label: 'Historique des actions sur le courrier', icon: 'k-icon k-i-calendar-date', command: () => historiqueDocument(element,element.nom,'utilisateur')},
        {label: 'Reconditionner ce(s) courrier(s)', icon: 'k-icon k-i-information', command: () => reconditionner(element)},
        ]
  } 

  useEffect(()=>{
    GetDataOnce(UrlContenuClasseur).then((rc)=>{
      setCourriers(rc.data);
    })
    },[UrlContenuClasseur]);
  
  const afficherDocument=(element)=>{

    setTitreFenetre("COURRIER N° : "+element.reference);
    setVisibleVisualiserCourrierWindow(true);
    if(element.id.includes("A")){
      setTypeForm("MesArriveeArchive");
    }
    else {
      setTypeForm("MesDepartArchive");
    }
    setLeCourrier({...element,id:element.id.split("_")[1]});
  };

  const historiqueDocument=(element)=>{
    setHtml(element.trace);
    setVisibleHtmlTypeWindow(true);
    setTitreFenetre("HISTORIQUE DES ACTIONS EFFECTUEES SUR LE COURRIER");
    //setId(element.id);
  };

  const reconditionner=(element)=>{
    if(selectedRows){
      confirmDialog(toastCF,"Voulez-vous vraiment reconditionner ce(ces) courrier(s) ?\r Cette action est irréversible !",toggleDialog,"reconditionnement");
    }
    else{
      AfficherToastErreur("Attention! Vous n'avez selectionné aucun courrier. ");
    }
  };

 
    
    const toggleDialog = (choix,typeConfirme) => {
      if(choix==='oui')
      {
        switch(typeConfirme)
        {
          case "reconditionnement":
            setVisibleReconditionWindow(true);
            break;
          default:
            break;
        }
      }
      toastCF.current.clear();
      setMessage('');
    };

    const AfficherToastErreur=(message)=>{
    
      toastError.current.show({severity:'error', summary: 'Echec', detail:message,  sticky: true});
  }
 
    const initFilters = () => {
      setFilters({'global': { value: null, matchMode: FilterMatchMode.CONTAINS }});
      setGlobalFilterValue('');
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

    
   
    const onCustomPage = (event) => {
        setFirst(event.first);
        setRows(event.rows);
    }
  

  const handleOnhideHtmlTypeWindow=()=>{
        setVisibleHtmlTypeWindow(false);
  }
  
  const handleOnhideReconditionWindow=()=>{
    setVisibleReconditionWindow(false);
    rechargerListe();
  }

  const handleOnhidePieceJointe=()=>{
    setVisibleAffichagePieceJointeWindow(false);
  }
  const handleOnVisualiserCourrierWindow=()=>{
    setVisibleVisualiserCourrierWindow(false);
    rechargerListe();
  };
   
  const rechargerListe=()=>{
    GetDataOnce(UrlContenuClasseur).then((rc)=>{
      setCourriers(rc.data);
    })
  }
  const onSelectionChange=(e)=>{
        setSelectedRows(e.value);
  }



  
  const renderHeader=GrilleHeader("Courriers",colonnes,courriers,globalFilterValue,onGlobalFilterChange,clearFilter);
  const template = PaginatorTemplate;

    return (  
    <Dialog header={header} visible={visibilite} style={styleFenetre} 
        onHide={handleOnhide} position="top">
        <Toast ref={toast} />
        <Toast ref={toastError} position="top-center" style={{width:"50%",fontSize:"20px"}}/>
        <Toast ref={toastCF} position="top-center" />

        <ContextMenu style={{width:'35%',boxShadow: '3px 3px 3px 5px #0a94'}} model={contextmenuModel(selectedElement)}  
          ref={cm} onHide={() => setSelectedElement(null)}/>
        {message&&<Confirm Titre={"Confirmation !"} Message={message} toggleDialog={toggleDialog} />}
        
        {visibleAffichagePieceJointeWindow&&<AffichagePiecesJointeWindow header={titreFenetre}  visibilite={visibleAffichagePieceJointeWindow} 
           handleOnhide={handleOnhidePieceJointe} urlPieces={urlAffichage}  />}

        {visibleHtmlTypeWindow&&<HtmlTypeWindow header={titreFenetre} visibilite={visibleHtmlTypeWindow} 
          handleOnhide={handleOnhideHtmlTypeWindow} html={html}/>}

        {visibleReconditionWindow&&<ReconditionWindow courrierids={recupIds(selectedRows)} currentuser={currentuser} 
        visibilite={visibleReconditionWindow}   handleOnhide={handleOnhideReconditionWindow} />}

        {visibleVisualiserCourrierWindow&&<VisualiserCourrierWindow header={titreFenetre} visibilite={visibleVisualiserCourrierWindow}  
          handleOnhide={handleOnVisualiserCourrierWindow}  typeForm={typeForm}  currentuser={currentuser} lecourrier={leCourrier} />}

        <div className="card">
          <DataTable value={courriers} dataKey="id" size="small" stripedRows editMode="row"
           paginatorClassName="justify-content-end" removableSort 
           paginator paginatorTemplate={template} first={first} rows={rows} onPage={onCustomPage} className="mt-1" rowClassName="grille-row-affichage" 
           onContextMenu={e => cm.current.show(e.originalEvent)} contextMenuSelection={selectedElement}
           onContextMenuSelectionChange={e => setSelectedElement(e.value)} selectionMode="multiple" 
           dragSelection selectionPageOnly selection={selectedRows} onSelectionChange={onSelectionChange}
            filters={filters} globalFilterFields={champfilterglobal}  header={renderHeader} responsiveLayout="scroll" emptyMessage="Aucun élément trouvé.">

              <Column  selectionMode="multiple" headerStyle={{width: '3em'}} style={{width: '3%'}}/>
              <Column header="N°" body={(_, { rowIndex }) => rowIndex + 1} style={{width: '3%'}}/>
              {
                colonnes.map((col)=>(
                  <Column key={col.field} field={col.field} header={col.header} sortable 
                   hidden={col.field==='id'} />
                )
                )
              }
          </DataTable>
        </div>
        
    </Dialog>
    );
}
 
export default AffichageContenuConteneurWindow;
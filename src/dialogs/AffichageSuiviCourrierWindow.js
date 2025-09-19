import React, { useState,useEffect ,useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Toast } from 'primereact/toast';
import { FilterMatchMode } from 'primereact/api';
import { Dialog } from 'primereact/dialog';
import { ContextMenu } from 'primereact/contextmenu';
import { PaginatorTemplate } from '../config/PaginatorTemplate';
import { URL_PREFIX } from '../config/url-prefix';
import GetDataOnce from '../dal/GetDataOnce';
import GrilleHeader from '../config/GrilleHeader';
import Confirm from './Confirm';
import { recupIds } from '../config/mainFunctions';
import {CourrierWindow as InfosFr} from "../config/langue/fr";
import {CourrierWindow as InfosEn} from "../config/langue/en";
import {CourrierWindow as InfosPor} from "../config/langue/por";
import SendFormData from '../dal/SendFormData';
import Erreur from './Erreur';
import AffichageWindow from './AffichageWindow';

const AffichageSuiviCourrierWindow = ({header,visibilite,handleOnhide,currentuser,handleRechargement}) => {   
   
  const cm = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const toast = useRef(null);
  const [first, setFirst] = useState(0);
  const UrlCourrierInstance=URL_PREFIX+'generic/lister?vue=vue_ged_suivi_courrierarrivee';
  const [selectedElement, setSelectedElement] = useState(null);
  const [selectedRows, setSelectedRows] = useState(null);
  const [rows, setRows] = useState(10);
  const styleFenetre={ width: '80%'};
  const [valeur,setValeur]=useState([]);
  const [loading, setLoading] = useState(true);
  const [globalFilterValue, setGlobalFilterValue] = useState('');
  const[message,setMessage]=useState('');
  const [typeConfirme,setTypeConfirme]=useState("");
  const[erreur,setErreur]=useState('');
  const[visibleErreur,setVisibleErreur]=useState(false);
  const[visibleAffichageWindow,setVisibleAffichageWindow]=useState(false);
  const[urlAffichage,setUrlAffichage]=useState('');
  const [typeAffichage,setTypeAffichage]=useState("");
  const [titreFenetre,setTitreFenetre]=useState("");

  const champfilterglobal=['numArrivee', 'Expediteur', 'objet','dateReception','dataEcheance'];
  const colonnes=[
    {field: 'numArrivee', header: texteValues.numArrivee,style:{minWidth:'10%'}},
    {field: 'dateReception', header: texteValues.dateReception,style:{minWidth:'10%'}},
    {field: 'Expediteur', header: texteValues.Expediteur,style:{minWidth:'20%'}},
    {field: 'objet', header: texteValues.objet,style:{minWidth:'20%'}},
    {field: 'dateEcheance', header: texteValues.dataEcheance,style:{minWidth:'10%'}},];

  const [filters, setFilters] = useState({'global': { value: null, matchMode: FilterMatchMode.CONTAINS } });
  const contextmenuModel=(element)=>
  {
      return [ 
      {label: texteValues.cloturer, icon: 'pi pi-stop-circle', command: () => cloturerCourrier(element)},
      {label: texteValues.chezqui, icon: 'k-icon k-i-invert-colors', command: () =>   getChezQui(element)},
      ]
  } 

  

  useEffect(()=>{
    GetDataOnce(UrlCourrierInstance).then((rData)=>{
      setValeur(rData.data);
    });
    },[UrlCourrierInstance,loading]);

    

    const cloturerCourrier=(element)=>{
      if(selectedRows){
        setMessage("Voulez-vous vraiment clôturer "+(selectedRows.length>1?'ces '+selectedRows.length:'ce')+" courrier(s) ?");
        setTypeConfirme("Cloturer");
      }
      else{
        setErreur("Attention! Vous n'avez selectionné aucun courrier. ");
        toggleDialogErreur();
      }
    }
  
   const getChezQui=(element)=>{
    setUrlAffichage(URL_PREFIX+'ged/getCourrierChezQui?classe=ged.CourrierArrivee&id='+element.id);        
      setTitreFenetre("UTILISATEURS CHEZ QUI SE TROUVE LE COURRIER");
      setTypeAffichage("utilisateurChezQui");
      setVisibleAffichageWindow(true);
   }
    
    const toggleDialog = (choix) => {
      if(choix==='oui')
      {
        switch(typeConfirme)
        {
          case "Cloturer":
            let ids=recupIds(selectedRows);
            let url=URL_PREFIX+'ged/cloturerCourriers'
            if(ids!==""){
              var formData = new FormData();
              formData.append("idUtilisateur", currentuser.id);
              formData.append("ids", ids);
              formData.append("classe", "ged.CourrierArrivee");
              SendFormData(url,formData).then((r)=>{
                if(r.success){
                  toast.current.show({severity:'success', summary: 'Success', detail:r.success, life: 3000});
                  setLoading(!loading);
                  handleRechargement(true);
                }
                else
                  toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
              }) 
            }
            break;
          default:
            break;
        }
      }
      setMessage('');
    };

   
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
  

  
    const handleOnhideAffichageWindow=()=>{
      setVisibleAffichageWindow(false);
    }
   
  const onSelectionChange=(e)=>{
        setSelectedRows(e.value);
      }

  const toggleDialogErreur = () => {
    setVisibleErreur(!visibleErreur);
  };
  const statusDateReception = (rowData) => {
    return new Date(rowData.dateReception).toLocaleDateString();
  }
  const statusDateEcheance = (rowData) => {
    if(!rowData.dateEcheance)
      return ""
    return new Date(rowData.dateEcheance).toLocaleDateString();
  }

  const statusExpireDans = (rowData) => {
    let nombre=(new Date(rowData.dateEcheance)).getDate()-(new Date()).getDate();
    if(nombre<0)
      return texteValues.exprire
    return nombre.toString()+" "+texteValues.jour;
  }
  

   
  const renderHeader=GrilleHeader("Mails",colonnes,valeur,globalFilterValue,onGlobalFilterChange,clearFilter);
  const template = PaginatorTemplate;

    return (  
    <Dialog header={header} visible={visibilite} style={styleFenetre} 
        onHide={handleOnhide} position="top">
        <Toast ref={toast} />
        <ContextMenu style={{width:'35%',boxShadow: '3px 3px 3px 5px #0a94'}} model={contextmenuModel(selectedElement)}  
          ref={cm} onHide={() => setSelectedElement(null)}/>
        {visibleErreur&&<Erreur Message={message} Titre={erreur} toggleDialog={toggleDialogErreur} />}
        {message&&<Confirm Titre={"Confirmation !"} Message={message} toggleDialog={toggleDialog} />}
        {visibleAffichageWindow&&<AffichageWindow urlAffichage={urlAffichage} typeAffichage={typeAffichage} header={titreFenetre} 
        visibilite={visibleAffichageWindow} handleOnhide={handleOnhideAffichageWindow} />}
        <div className="card">
                
          <DataTable value={valeur} dataKey="id" size="small" stripedRows editMode="row"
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
                   hidden={col.field==='id'}/>
                )
                )
              }
              <Column header={texteValues.expriredans} body={statusExpireDans} style={{ width: '10%' }}></Column>
          </DataTable>
        </div>
        
    </Dialog>
    );
}
 
export default AffichageSuiviCourrierWindow;
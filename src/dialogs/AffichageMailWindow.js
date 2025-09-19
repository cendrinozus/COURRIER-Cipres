import React, { useState,useEffect ,useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Dropdown } from 'primereact/dropdown';
import { Column } from 'primereact/column';
import { Toast } from 'primereact/toast';
import { FilterMatchMode } from 'primereact/api';
import { Dialog } from 'primereact/dialog';
import { ProgressBar } from 'primereact/progressbar';
import { ContextMenu } from 'primereact/contextmenu';
import { PaginatorTemplate } from '../config/PaginatorTemplate';
import { URL_PREFIX } from '../config/url-prefix';
import GetDataOnce from '../dal/GetDataOnce';
import GrilleHeader from '../config/GrilleHeader';
import HtmlTypeWindow from './HtmlTypeWindow';
import Confirm from './Confirm';
import SendData from '../dal/SendData';
import { recupIds } from '../config/mainFunctions';
import {MailWindow as InfosFr} from "../config/langue/fr";
import {MailWindow as InfosEn} from "../config/langue/en";
import {MailWindow as InfosPor} from "../config/langue/por";
import SendFormData from '../dal/SendFormData';

const AffichageMailWindow = ({header,visibilite,handleOnhide,currentuser}) => {   
   
  const cm = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const toast = useRef(null);
  const [first, setFirst] = useState(0);
  const UrlMailNonLu=URL_PREFIX+'ged/getMesMail';
  const UrlTypeCourrier=URL_PREFIX+'generic/lister?classe=ged.TypeDocument&categorieDocument=COURRIER';
  const [UrlAllMail,setUrlAllMail]=useState(URL_PREFIX+'generic/lister?classe=ged.Mail&tri=DESC&ajoutGed=0');
  const [selectedElement, setSelectedElement] = useState(null);
  const [selectedRows, setSelectedRows] = useState(null);
  const [rows, setRows] = useState(10);
  const [titreFenetre,setTitreFenetre]=useState("");
  const styleFenetre={ width: '80%'};
  const [visibleHtmlTypeWindow,setVisibleHtmlTypeWindow]=useState(false);
  const [valeur,setValeur]=useState([]);
  const [loading, setLoading] = useState(true);
  const [globalFilterValue, setGlobalFilterValue] = useState('');
  const [html,setHtml]=useState('');
  const[message,setMessage]=useState('');
  const [typeConfirme,setTypeConfirme]=useState("");
  const [typeCourrierData, setTypeCourrierData] = useState([]);

  const champfilterglobal=['expediteur', 'objet', 'date'];
  const colonnes=[
  {field: 'expediteur', header: texteValues.expediteur,style:{minWidth:'28%'}},
  {field: 'objet', header: texteValues.objet,style:{minWidth:'45%'}},
  {field: 'date', header: texteValues.date,style:{minWidth:'20%'}},];

  const [filters, setFilters] = useState({'global': { value: null, matchMode: FilterMatchMode.CONTAINS } });
  const contextmenuModel=(element)=>
  {
      return [ 
      {label: texteValues.Visualiser, icon: 'k-icon k-i-invert-colors', command: () => afficherCourrier(element)},
      {label: texteValues.supprimer, icon: 'k-icon k-i-information', command: () =>SupprimerMails(element)}
      ]
  } 

  

  useEffect(()=>{
    GetDataOnce(UrlTypeCourrier).then((rtypecourrier)=>{
      setTypeCourrierData(rtypecourrier.data);
    })
    GetDataOnce(UrlMailNonLu).then((r)=>{
      if(r.success){
        
      }
      GetDataOnce(UrlAllMail).then((rData)=>{
        setValeur(rData.data);
        setLoading(false)
      });
      
    });
    },[UrlMailNonLu,UrlAllMail,UrlTypeCourrier]);

    const statusEditor = (options) => {
      return (
          <Dropdown value={options.value} options={typeCourrierData} optionLabel="nom" 
              onChange={(e) => options.editorCallback(e.value)} placeholder="Choisir le type de courrier"
              itemTemplate={(option) => {
                  return <span >{option.nom}</span>
              }} />
      );
    }

    const afficherCourrier=(element)=>{
      setHtml(element.contenu+"###")
      setVisibleHtmlTypeWindow(true);
      setTitreFenetre("AFFICHAGE DU CONTENU DU MAIL : "+element.objet);
    }
  
    const SupprimerMails=(element)=>{
      setMessage("Voulez-vous vraiment supprimer "+(selectedRows.length>1?'ces '+selectedRows.length:'ce')+" Mail(s) ?");
      setTypeConfirme("Suppression");
    }
    
    const toggleDialog = (choix) => {
      if(choix==='oui')
      {
        let infosToSend={};
        switch(typeConfirme)
        {
          case "Suppression":
            let urlSupression=URL_PREFIX+'generic/supprimer';
            infosToSend={ids:recupIds(selectedRows),classe:'ged.Mail'};
            SendData(urlSupression,infosToSend).then((rS)=>{//envoie 
              AfficherToast(rS,typeConfirme);
              setUrlAllMail(UrlAllMail+"&");
            }); 
            break;
          default:
            break;
        }
      }
      setMessage('');
    };

    const AfficherToast=(reponse,typeconfirme)=>{
      if(reponse.success)
        toast.current.show({severity:'success', summary: 'Success', detail:typeconfirme+' effectué(e) avec succès', life: 2000});
      else
        toast.current.show({severity:'error', summary: 'Echec', detail:typeconfirme+' non effectué(e)!', life: 2000});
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

   
  const onSelectionChange=(e)=>{
        setSelectedRows(e.value);
      }

  const onRowEditComplete = (e) => {
    if(e.newData.typeCourrier_id){
      var formData = new FormData();
      let url=URL_PREFIX+'ged/importerMails';
      formData.append("id", e.newData.id);
      formData.append("typeCourrier_id", e.newData.typeCourrier_id.id);
      formData.append("lastUserId",currentuser.id);
      SendFormData(url,formData).then((r)=>{
        if(r.success){
          toast.current.show({severity:'success', summary: 'Success', detail:'Enregistrement effectué avec succès', life: 2000});
          setUrlAllMail(UrlAllMail+"&");
        }
        else
          toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
      })
    }
    else
    {
      toast.current.show({severity:'error', summary: 'Echec', detail:'Spécifier le type de courrier !', life: 2000});
    }  
  }

   
  const renderHeader=GrilleHeader("Mails",colonnes,valeur,globalFilterValue,onGlobalFilterChange,clearFilter);
  const template = PaginatorTemplate;

    return (  
    <Dialog header={header} visible={visibilite} style={styleFenetre} 
        onHide={handleOnhide} position="top">
        <Toast ref={toast} />
        <ContextMenu style={{width:'35%',boxShadow: '3px 3px 3px 5px #0a94'}} model={contextmenuModel(selectedElement)}  
          ref={cm} onHide={() => setSelectedElement(null)}/>
        {message&&<Confirm Titre={"Confirmation !"} Message={message} toggleDialog={toggleDialog} />}
        {visibleHtmlTypeWindow&&<HtmlTypeWindow header={titreFenetre} visibilite={visibleHtmlTypeWindow} 
          handleOnhide={handleOnhideHtmlTypeWindow} html={html}/>}
        <div className="card">
          {loading&&<ProgressBar mode="indeterminate" style={{ height: '6px' }}></ProgressBar>}
          
          <DataTable value={valeur} dataKey="id" size="small" stripedRows editMode="row"
           paginatorClassName="justify-content-end" removableSort loading={loading} onRowEditComplete={onRowEditComplete}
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
              <Column field="typeCourrier_id" header={texteValues.typeCourrier}  editor={(options) => statusEditor(options)} style={{ width: '20%' }}></Column>
              <Column rowEditor headerStyle={{ width: '10%', minWidth: '8rem' }} bodyStyle={{ textAlign: 'center' }}/>
          </DataTable>
        </div>
        
    </Dialog>
    );
}
 
export default AffichageMailWindow;
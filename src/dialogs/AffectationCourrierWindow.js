import { DataTable } from 'primereact/datatable';
import React,{ useState,useEffect,useRef } from "react";
import { Dialog } from 'primereact/dialog';
import { FilterMatchMode } from 'primereact/api';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { InputText } from 'primereact/inputtext';
import GetDataOnce from "../dal/GetDataOnce";
import { recupIds } from '../config/mainFunctions';
import { URL_PREFIX } from '../config/url-prefix';

const AffectationCourrierWindow = ({header,visibilite,handleOnhide,currentuser,typeAffectation}) => {
  
  const projet=URL_PREFIX;
    const urlleft=projet+"generic/getCollaborateursDirects?id="+currentuser.id;
    const urlRight=projet+"generic/getGroupesCollaborateurs?id="+currentuser.id;
    
    const toast = useRef(null);
    const toastError = useRef(null);
    const [dataLeft,setDataLeft]=useState([]);
    const [dataRight,setDataRight]=useState([]);
    const [filtersLeft, setFiltersLeft] = useState({'global': { value: null, matchMode: FilterMatchMode.CONTAINS } });
    const [filtersRight, setFiltersRight] = useState({'global': { value: null, matchMode: FilterMatchMode.CONTAINS } });
    const [globalFilterValueLeft, setGlobalFilterValueLeft] = useState('');
    const [globalFilterValueRight, setGlobalFilterValueRight] = useState('');
    const [selectedRowsRight, setSelectedRowsRight] = useState([]);
    const [selectedRowsLeft, setSelectedRowsLeft] = useState([]);
    const champfilterglobalLeft=['nom', 'civilite', 'prenoms'];
    const champfilterglobalRight=['nom'];
    const colonnesLeft=[{field: 'id', header: 'ID',style:{minWidth:'1%'}},{field: 'civilite', header: 'Civilité',style:{minWidth:'20%'}},
    {field: 'nom', header: 'Nom',style:{minWidth:'30%'}}, {field: 'prenoms', header: 'Prénoms',style:{minWidth:'35%'}}];
    const colonnesRight=[{field: 'id', header: 'ID',style:{minWidth:'1%'}},{field: 'nom', header: 'Nom du Groupe',style:{minWidth:'80%'}}];



    useEffect (()=>{
        
        GetDataOnce(urlleft).then((rL)=>{ 
          setDataLeft(rL);
          
        });
        GetDataOnce(urlRight).then((rR)=>{ 
          setDataRight(rR) 
        });
        
    },[urlleft,urlRight]);
   
   
  
    const onGlobalFilterChangeLeft = (e) => {
      const value = e.target.value;
      let _filters = { ...filtersLeft };
      _filters['global'].value = value;
      setFiltersLeft(_filters);
      setGlobalFilterValueLeft(value);
    }

    const onGlobalFilterChangeRight = (e) => {
      const value = e.target.value;
      let _filters = { ...filtersRight };
      _filters['global'].value = value;
      setFiltersRight(_filters);
      setGlobalFilterValueRight(value);
    }
    
    const renderHeaderLeft=()=>{
      return (
        <div >
           <label className='LabelDeTitre'>COLLABORATEURS</label>
            <span className="p-input-icon-left"  >
                <i className="pi pi-search" />
                <InputText value={globalFilterValueLeft} onChange={onGlobalFilterChangeLeft}  style={{width:"350px"}}/>
            </span>
        </div>)
    };
    const renderHeaderRight=()=>{
      return (
        <div >
          <label className='LabelDeTitre'>GROUPE DE COLLABORATEURS</label>
            <span className="p-input-icon-left" >
              <i className="pi pi-search" />
              <InputText value={globalFilterValueRight} onChange={onGlobalFilterChangeRight}  style={{width:"100px"}} />
            </span>
        </div>)
    };
    

 
    
  
    const onSelectionChange=(e,lagrille)=>{
      if(lagrille==="left") {
          setSelectedRowsLeft(e.value);
        }
      else{
        setSelectedRowsRight(e.value);
      }
    }

    const sendDataGrid=()=>{
      if(!selectedRowsLeft ||(selectedRowsLeft.length===0 && selectedRowsRight.length===0)){
        toastError.current.show({severity:'error', summary: 'Echec', 
        detail:"AUCUN COLLABORATEUR NI GROUPE DE COLLABORATEURS CHOISIS !",  sticky: true});
      }
      else{
        let valeur="";
        let idCollaborateurs="" ;
        let idGroupesCollaborateurs="";
        if(typeAffectation==="Multiple"){
          idCollaborateurs=recupIds(selectedRowsLeft) ;
          idGroupesCollaborateurs=recupIds(selectedRowsRight);
          selectedRowsRight.forEach(element => { valeur+=element.nom+",\n"});
          valeur+="\n\r";
          selectedRowsLeft.forEach(element => { valeur+=element.civilite+" "+element.nom+" "+element.prenoms+",\n" });
        }else{
          idCollaborateurs=selectedRowsLeft.id ;
          valeur=selectedRowsLeft.civilite+" "+selectedRowsLeft.nom+" "+selectedRowsLeft.prenoms;
        }
        
       
        handleOnhide(idCollaborateurs,idGroupesCollaborateurs,valeur);
      }

    } 
    

  
   
  
    return (
      <Dialog header={header} visible={visibilite} style={{ width: '80%',height:'90%'}} 
      onHide={handleOnhide} position="top-right"  modal  contentStyle={{ height: '100%' }} >
        <Toast ref={toast} />
        <Toast ref={toastError} position="top-center" style={{width:"50%",fontSize:"20px"}}/>
        <div style={{width:"100%",float:"left",fontWeight:"bold",fontSize:"15px", fontFamily:"CourierNew"}}>
          <div className="gridleft" style={{height:'92%'}}>
            <DataTable value={dataLeft} dataKey="id" size="small" stripedRows removableSort 
            
              className="mt-1" rowClassName="grille-row-affichage" scrollable  scrollHeight="55vh"
              selectionMode="checkbox" dragSelection selectionPageOnly selection={selectedRowsLeft} onSelectionChange={(e)=>(onSelectionChange(e,'left'))}
              filters={filtersLeft} globalFilterFields={champfilterglobalLeft}  header={renderHeaderLeft} responsiveLayout="scroll" emptyMessage="Aucun élément trouvé.">

              <Column  selectionMode={typeAffectation==="Multiple"?"multiple":"single"} headerStyle={{width: '3em'}} style={{minWidth: '7%'}}/>
              <Column header="N°" body={(_, { rowIndex }) => rowIndex + 1} style={{minWidth: '7%'}}/>
              {colonnesLeft.map((col)=>(
                <Column key={col.field} field={col.field} header={col.header} sortable 
                hidden={col.field==='id'} style={col.style}/>
              )
              )} 
          </DataTable>
          </div>
          <div style={{width:'3%',float:"left",height:'92%'}}></div>
          
          {typeAffectation==="Multiple"&&
            <div className="gridright" style={{height:'92%'}}>
                <DataTable value={dataRight} dataKey="id" size="small" stripedRows removableSort
                  
                  className="mt-1" rowClassName="grille-row-affichage" scrollable scrollHeight="55vh"
                  selectionMode="checkbox" dragSelection selectionPageOnly selection={selectedRowsRight} onSelectionChange={(e)=>(onSelectionChange(e,'right'))}
                  filters={filtersRight} globalFilterFields={champfilterglobalRight}  header={renderHeaderRight} responsiveLayout="scroll" emptyMessage="Aucun élément trouvé.">
      
                    <Column  selectionMode="multiple" headerStyle={{width: '3em'}} style={{minWidth: '7%'}}/>
                    <Column header="N°" body={(_, { rowIndex }) => rowIndex + 1} style={{minWidth: '7%'}}/>
                    {colonnesRight.map((col)=>(
                      <Column key={col.field} field={col.field} header={col.header} sortable 
                      hidden={col.field==='id'} style={col.style}/>
                    )
                    )}
                </DataTable>
            </div>
          }
        </div>
        
        <center>
          <div style={{width:'100%',float:"left"}}>
            <Button type="button" icon="k-icon k-i-save" label='VALIDER' style={{width:'150px',backgroundColor:"#AD522D",color:"#FFFFFF",fontWeight:"bold"}}
              onClick={sendDataGrid} />
          </div>
         
        </center>
       
      </Dialog> 
      
       );
}
 
export default AffectationCourrierWindow;
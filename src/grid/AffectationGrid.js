import { DataTable } from 'primereact/datatable';
import React,{ useState,useEffect,useRef } from "react";
import { FilterMatchMode } from 'primereact/api';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { InputText } from 'primereact/inputtext';
import GetDataOnce from "../dal/GetDataOnce";
import SendData from '../dal/SendData';
import { URL_PREFIX } from '../config/url-prefix';

const AffectationGrid = ({infosAffectation}) => {
  
  const projet=URL_PREFIX;
    const urlleft=projet+"generic/getAutresElements?maitre="+infosAffectation.maitre+"&maitreId="+infosAffectation.maitreId
      +"&details="+infosAffectation.details+"&detailsClasse="+infosAffectation.detailsClasse;
    const urlRight=projet+"generic/getElements?maitre="+infosAffectation.maitre+"&maitreId="+infosAffectation.maitreId+"&details="+infosAffectation.details;
    const urlRetrait=projet+"generic/retirerElements?maitre="+infosAffectation.maitre+"&maitreId="+infosAffectation.maitreId+"&details="+infosAffectation.detailsClasse+"&";
    const urlAjout=projet+"generic/ajouterElements?maitre="+infosAffectation.maitre+"&maitreId="+infosAffectation.maitreId+"&details="+infosAffectation.detailsClasse+"&";
    const toast = useRef(null);
    const [dataLeft,setDataLeft]=useState({data:null});
    const [dataRight,setDataRight]=useState({data:null});
    const [filtersLeft, setFiltersLeft] = useState({'global': { value: null, matchMode: FilterMatchMode.CONTAINS } });
    const [filtersRight, setFiltersRight] = useState({'global': { value: null, matchMode: FilterMatchMode.CONTAINS } });
    const [globalFilterValueLeft, setGlobalFilterValueLeft] = useState('');
    const [globalFilterValueRight, setGlobalFilterValueRight] = useState('');
    const [selectedRowsRight, setSelectedRowsRight] = useState([]);
    const [selectedRowsLeft, setSelectedRowsLeft] = useState([]);
    let champfilterglobal=['nom', 'code', 'libelle'];
    let colonnes=useState([{field: 'id', header: 'ID',style:{minWidth:'1%'}},{field: 'code', header: 'Code',style:{minWidth:'11%'}},
    {field: 'libelle', header: 'Libellé',style:{minWidth:'75%'}}]);


    switch(infosAffectation.details)
    {
      case 'droits': champfilterglobal=['nom', 'code', 'libelle'];
       colonnes=[{field: 'id', header: 'ID',style:{minWidth:'1%'}},{field: 'code', header: 'Code',style:{minWidth:'11%'}},
      {field: 'libelle', header: 'Libellé',style:{minWidth:'75%'}}];
      break;
      case 'compteBudgetaires': champfilterglobal=['nom', 'code'];
       colonnes=[{field: 'id', header: 'ID',style:{minWidth:'1%'}},{field: 'code', header: 'Code',style:{minWidth:'11%'}},
      {field: 'libelle', header: 'Libellé',style:{minWidth:'75%'}}];
      break;
      case 'utilisateurs': champfilterglobal=['nom', 'prenoms'];
      colonnes=[{field: 'id', header: 'ID',style:{minWidth:'1%'}},{field: 'nom', header: 'Nom',style:{minWidth:'35%'}},
      {field: 'prenoms', header: 'Prénoms',style:{minWidth:'50%'}}];
      break;
      default:
        break;
    }

    useEffect (()=>{
        
        GetDataOnce(urlleft).then((rL)=>{ 
          setDataLeft({data:rL});
          
        });
        GetDataOnce(urlRight).then((rR)=>{ 
          setDataRight({data:rR}) 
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
        <div style={{backgroundColor: '#edf7ee'}} >
            <span className="p-input-icon-left"  >
                <i className="pi pi-search" />
                <InputText value={globalFilterValueLeft} onChange={onGlobalFilterChangeLeft}
                 placeholder={'Rechercher autres '+infosAffectation.details}  style={{width:"350px"}}/>
            </span>
        </div>)
    };
    const renderHeaderRight=()=>{
      return (
        <div style={{backgroundColor: '#edf7ee'}}>
            <span className="p-input-icon-left" >
              <i className="pi pi-search" />
              <InputText value={globalFilterValueRight} onChange={onGlobalFilterChangeRight} 
                placeholder={'Rechercher '+infosAffectation.details} style={{width:"350px"}} />
            </span>
        </div>)
    };
    

 
    
  
    const onSelectionChange=(e,lagrille)=>{
      if(lagrille==="left")
        setSelectedRowsLeft(e.value);
      else
        setSelectedRowsRight(e.value);
    }

    const sendDataGrid=(e,sens)=>{
      if(sens==="R"){
        if(selectedRowsLeft.length>0){
          selectedRowsLeft.forEach(element => {
            if(!dataRight.data.includes(element))
              dataRight.data.unshift(element);
          });
          let filteredRows = dataLeft.data.filter((value)=>(!selectedRowsLeft.includes(value)));
          setDataLeft({data:filteredRows})
          setDataRight({data:dataRight.data})
        }
      }
      else{
        if(selectedRowsRight.length>0){
          selectedRowsRight.forEach(element => {
            if(!dataLeft.data.includes(element))
              dataLeft.data.unshift(element);
          });
          let filteredRows = dataRight.data.filter((value)=>(!selectedRowsRight.includes(value)));
          setDataRight({data:filteredRows})
          setDataLeft({data:dataLeft.data})
        }
      }
    } 
    
    function recupIds(Rows){
      let ids="";
      Rows.forEach(element => {
        ids+=element.id.toString()+',';
      });
      return ids.slice(0, -1);
    }

    const retrait_ajout=(url)=>{
      SendData(url).then((rA)=>{//ajout des element de droite
        if(rA.success)
          toast.current.show({severity:'success', summary: 'Success', detail:'Affactation effectuée avec succès', life: 2000});
        else
          toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'affectation !', life: 2000});
      })
    }

    
    const saveData=()=>{
      let urlEnvoiRetrait="";
      let urlEnvoiAjout="";
      if(dataLeft.data.length>0&&dataRight.data.length===0){
        urlEnvoiRetrait=urlRetrait+'detailsIds='+recupIds(dataLeft.data);
        retrait_ajout(urlEnvoiRetrait);
      }
      else {
        if(dataLeft.data.length===0&&dataRight.data.length>0){
          urlEnvoiAjout=urlEnvoiRetrait=urlAjout+'detailsIds='+recupIds(dataRight.data);
        }
        else if(dataLeft.data.length>0&&dataRight.data.length>0){
          urlEnvoiAjout=urlAjout+'detailsIds='+recupIds(dataRight.data);
          urlEnvoiRetrait=urlRetrait+'detailsIds='+recupIds(dataLeft.data);
        }
       
        SendData(urlEnvoiRetrait).then((rR)=>{//retrait des element de gauche
          if(rR.success){
            SendData(urlEnvoiAjout).then((rA)=>{//ajout des element de droite
              if(rA.success)
                toast.current.show({severity:'success', summary: 'Success', detail:'Affactation effectuée avec succès', life: 2000});
              else
                toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'affectation !', life: 2000});
            }) 
          }
        }) 
      }
    }

  
    return (
      <div>
        <Toast ref={toast} />
        <div className="gridAffectationLeft">
           {dataLeft&&
          <DataTable value={dataLeft.data} dataKey="id" size="small" stripedRows removableSort 
            tableClassName='Apparence-grille' 
            className="mt-1" rowClassName="grille-row-affichage" scrollable  scrollHeight="360px"
            selectionMode="checkbox" dragSelection selectionPageOnly selection={selectedRowsLeft} onSelectionChange={(e)=>(onSelectionChange(e,'left'))}
            filters={filtersLeft} globalFilterFields={champfilterglobal}  header={renderHeaderLeft} responsiveLayout="scroll" emptyMessage="Aucun élément trouvé.">

             <Column  selectionMode="multiple" headerStyle={{width: '3em'}} style={{minWidth: '7%'}}/>
             <Column header="N°" body={(_, { rowIndex }) => rowIndex + 1} style={{minWidth: '7%'}}/>
             {colonnes.map((col)=>(
               <Column key={col.field} field={col.field} header={col.header} sortable 
               hidden={col.field==='id'} style={col.style}/>
             )
             )} 
         </DataTable>
           }
        </div>
        <div className='bouttons-affectation'>
          <div className="bouttons-affectation-container">
            <Button type="button" icon="pi pi-angle-right" style={{float:'left',width:'50px',marginLeft:'10px'}}
                onClick={(e)=>sendDataGrid(e,'R')} />
            <Button type="button" icon="pi pi-angle-left" style={{float:'left',width:'50px',marginTop:'10px',marginLeft:'10px'}}
              onClick={(e)=>sendDataGrid(e,'L')} />
          </div>
        </div>
        <div className="gridAffectationRight">
            {dataRight&&
            <DataTable value={dataRight.data} dataKey="id" size="small" stripedRows removableSort
              tableClassName='Apparence-grille'  
              className="mt-1" rowClassName="grille-row-affichage" scrollable scrollHeight="360px"
              selectionMode="checkbox" dragSelection selectionPageOnly selection={selectedRowsRight} onSelectionChange={(e)=>(onSelectionChange(e,'right'))}
              filters={filtersRight} globalFilterFields={champfilterglobal}  header={renderHeaderRight} responsiveLayout="scroll" emptyMessage="Aucun élément trouvé.">
  
                <Column  selectionMode="multiple" headerStyle={{width: '3em'}} style={{minWidth: '7%'}}/>
                <Column header="N°" body={(_, { rowIndex }) => rowIndex + 1} style={{minWidth: '7%'}}/>
                {colonnes.map((col)=>(
                  <Column key={col.field} field={col.field} header={col.header} sortable 
                  hidden={col.field==='id'} style={col.style}/>
                )
                )}
            </DataTable>
            }
        </div>
        <Button type="button" icon="k-icon k-i-save" label='ENREGISTRER' style={{width:'100%'}}
            onClick={saveData} />
      </div> 
      
       );
}
 
export default AffectationGrid;
import React, { useState,useRef,useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { FilterMatchMode } from 'primereact/api';
import { ContextMenu } from 'primereact/contextmenu';
import { Tooltip } from 'primereact/tooltip';
import { PaginatorTemplate } from '../config/PaginatorTemplate';
import GrilleHeader from '../config/GrilleHeader';

const GenericGrid = ({data,colonnes,champfilterglobal,typeGrid,valeurcontextmenu,handletogglePrint}) => {
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(10);
  const [globalFilterValue, setGlobalFilterValue] = useState('');
  const [selectedElement, setSelectedElement] = useState(null);
  const [selectedRows, setSelectedRows] = useState(null);
  var lesfiltre=  {'global': { value: null, matchMode: FilterMatchMode.CONTAINS }};
  const [filters, setFilters] = useState(lesfiltre);
  for (let x=0;x<champfilterglobal.length;x++){
    lesfiltre[champfilterglobal[x]]={ value: null, matchMode: FilterMatchMode.CONTAINS }
  }
  
  useEffect ((lesfiltre)=>{
    
    setFilters(lesfiltre);
  },[]); 
 
  const cm = useRef(null);
  const [contextmenuModel,setcontextmenuModel]= useState(valeurcontextmenu(selectedElement,selectedRows));
  const initFilters = () => {
    setFilters(lesfiltre);
    setGlobalFilterValue('');
  }
  

 
  const clearFilter = () => {
    initFilters();
  }
  
  const onGlobalFilterChange = (e) => {
    const value = e.target.value;
    let _filters = { ...lesfiltre };
    _filters['global'].value = value;
    setFilters(_filters);
    setGlobalFilterValue(value);
  }

  const onCustomPage = (event) => {
    setFirst(event.first);
    setRows(event.rows);
  }

  const renderHeader=GrilleHeader(typeGrid,colonnes,data,globalFilterValue,onGlobalFilterChange,clearFilter);
  const template = PaginatorTemplate;

  const status = (rowData) => {
    if(rowData.feuille===0||rowData.cloture===0)
      return 'Non'
    return 'Oui';
  };
  const templateResultat = (rowData) => {
    if(rowData.resultat)
      return rowData.resultat.toLocaleString();  
    return ""
  }

  const gridButton = (rowData) => {
    return <Button type="button" icon='pi pi-print' className="p-button-sm p-button-text" onClick={() => handletogglePrint(rowData)} />;
  };

   const templateDateDebut= (rowData) => {
      return (new Date( rowData.debut)).toLocaleDateString();
    };
  const templateDateFin= (rowData) => {
      return (new Date( rowData.fin)).toLocaleDateString();
    };

  const onContextMenu = (e) => {
  
  if(["Interim"].includes(typeGrid)){
    let filteredMenu=valeurcontextmenu(e.data,selectedRows);
    if(e.data.cloture===1)
      filteredMenu=filteredMenu.filter(e=>(e.ordre!==2));
    setcontextmenuModel(filteredMenu);
  }
  else
      setcontextmenuModel(valeurcontextmenu(e.data,selectedRows));
  
  cm.current.show(e.originalEvent)
};

  

  
    return (
      <div>
        <ContextMenu style={{width:'30%'}} model={contextmenuModel} ref={cm} onHide={() => setSelectedElement(null)}/>
        <div className="card">
          <Tooltip target=".export-buttons>button" position="top" />
          <DataTable scrollable scrollHeight="500px" 
          value={data} dataKey="id" size="small" showGridlines stripedRows responsiveLayout="scroll" paginatorClassName="justify-content-end" 
           paginator paginatorPosition='top' paginatorTemplate={template} first={first} rows={rows} onPage={onCustomPage} className="mt-1" rowClassName="grille-row" style={{fontWeight:"bold",fontSize:"15px", fontFamily:"CourierNew"}}
           removableSort  contextMenuSelection={selectedElement} onContextMenuSelectionChange={e => setSelectedElement(e.value)}
            onContextMenu={onContextMenu}  resizableColumns columnResizeMode="fit" 
            selectionMode="multiple" dragSelection selection={selectedRows} onSelectionChange={e => setSelectedRows(e.value)}
            filterDisplay="row" filters={filters}  globalFilterFields={champfilterglobal}  header={renderHeader} emptyMessage="Aucun élément trouvé.">
              
              <Column  selectionMode="multiple" headerStyle={{width: '3em'}} style={{width: '5%'}}/>
              <Column header="N°" body={(_, { rowIndex }) => rowIndex + 1} style={{width: '3em'}} />
              {colonnes.map((col)=>(
                <Column key={col.field} field={col.field} header={col.header} sortable hidden={col.field==='id'} 
                style={col.style}
                filter showFilterMenu={false} 
                body={['cloture','feuille'].includes(col.field)?status:
                (col.field==='print'?gridButton:
                (col.field==='resultat'?templateResultat:
                (col.field==='debut'?templateDateDebut:
                (col.field==='fin'?templateDateFin:null))))}/>
              )
              )}
          </DataTable>
        </div>
      </div> 
      
       );
}
 
export default GenericGrid;
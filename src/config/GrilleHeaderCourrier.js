import jsPDF from "jspdf";
import autoTable from 'jspdf-autotable';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';

const GrilleHeaderCourrier = (typeGrid,colonnes,data,globalFilterValue,onGlobalFilterChange,clearFilter) => {
    
    const toolTipOntion={position: 'top'};
    const exportPdf = () => {
        const doc = new jsPDF('l');
        const exportColumns = colonnes.map(col => ({ title: col.header, dataKey: col.field }));
        var result = [];
        data.forEach(element => {
          var ligne=[];
          for(var col in colonnes)
            ligne.push(element[colonnes[col].field]);
          result.push(ligne);
        });
        autoTable(doc,{head:[exportColumns],body:result});
        doc.save(typeGrid+'s.pdf');
      }
    
      const exportExcel = () => {
          import('xlsx').then(xlsx => {
              const worksheet = xlsx.utils.json_to_sheet(data);
              const workbook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
              const excelBuffer = xlsx.write(workbook, { bookType: 'xlsx', type: 'array' });
              saveAsExcelFile(excelBuffer, typeGrid);
          });
      }
    
      const saveAsExcelFile = (buffer, fileName) => {
          import('file-saver').then(module => {
              if (module && module.default) {
                  let EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
                  let EXCEL_EXTENSION = '.xlsx';
                  const data = new Blob([buffer], {
                      type: EXCEL_TYPE
                  });
    
                  module.default.saveAs(data, fileName + '_export_' + new Date().getTime() + EXCEL_EXTENSION);
              }
          });
      }
      return (
        <div className="flex justify-content-between">
            <div className="flex align-items-center export-buttons">
           
            
            <Button type="button" icon="pi pi-file-excel" onClick={exportExcel} className="p-button-success mr-2" 
            tooltip="Export Excel" tooltipOptions={toolTipOntion}/>
            <Button type="button" icon="pi pi-file-pdf" onClick={exportPdf} className="p-button-warning mr-2" 
            tooltip="Export PDF" tooltipOptions={toolTipOntion}/>
            
            
            </div>
            <div>
            <span className="p-input-icon-left" style={{marginRight:'10px'}}>
                <i className="pi pi-search" />
                <InputText value={globalFilterValue} onChange={onGlobalFilterChange} placeholder="Recherche Globale" />
            </span>
            <Button type="button" icon="pi pi-filter-slash" label="Effacer" className="p-button-outlined" onClick={clearFilter} />
            </div>
        </div>
    )
  };

 
export default GrilleHeaderCourrier;
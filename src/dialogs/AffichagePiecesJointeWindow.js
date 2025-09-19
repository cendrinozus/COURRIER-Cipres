import React, { useState,useEffect,useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { classNames } from 'primereact/utils';
import { Toast } from 'primereact/toast';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { PaginatorTemplate } from '../config/PaginatorTemplate';
import { URL_PREFIX } from '../config/url-prefix';
import GetDataOnce from '../dal/GetDataOnce';
import PdfQRCodeWindow from './PdfQRCodeWindow';
import SendFormData from '../dal/SendFormData';
import { confirmDialogData } from '../config/mainFunctions';
import ImporterFichierWindow from './ImporterFichierWindow';
import GetFileData from '../dal/GetFileData';

const AffichagePiecesJointeWindow = ({header,visibilite,handleOnhide,urlPieces,currentuser,classe,item}) => {   
 /*  console.log("tttttttttttttttt");
  console.log(selectedElement) */
    
  const toast = useRef(null);
  const toastCF = useRef(null);
  const toastError = useRef(null);
  const [first, setFirst] = useState(0);
  const [selectedElement, setSelectedElement] = useState(null);
  const [rows, setRows] = useState(10);
  const [titreFenetre,setTitreFenetre]=useState("");
  const styleFenetre={ width: '80%', height:"100%"};
  const [visiblePDFWindow,setVisiblePDFWindow]=useState(false);
  const [visibleImporterFichierWindow,setVisibleImporterFichierWindow]=useState(false);
  const [valeur,setValeur]=useState([]);
  const[urlAffichage,setUrlAffichage]=useState('');


  useEffect(()=>{
      GetDataOnce(urlPieces).then((rpiece)=>{setValeur(rpiece.data);});
    },[urlPieces]
  );


    const onCustomPage = (event) => {
        setFirst(event.first);
        setRows(event.rows);
    };
  

    const handleOnhidePDFpWindow=()=>{
        setVisiblePDFWindow(false);
      };

    const handleOnhideImporterFichierWindow=()=>{
      setVisibleImporterFichierWindow(false);
      GetDataOnce(urlPieces).then((rpiece)=>{setValeur(rpiece.data);});
    };

    const afficherCourrier=(element)=>{
      let ext=element.url.split(".").slice(-1)[0];
      if(["docx","xlsx","csv","zip","rar","doc","xls","pptx","ppt"].includes(ext)){
        GetFileData(URL_PREFIX+'ged/telechargerPieceJointe?nom='+element.url).then((r)=>{ 
          const url=URL.createObjectURL(r);
          const tempLink = document.createElement("a");
          tempLink.href = url;
          tempLink.setAttribute( "download", element.libelle+"." +ext); 
          document.body.appendChild(tempLink);
          tempLink.click();
          /* window.open("download/"+ element.libelle+"." +ext) */
          // Clean up the temporary elements and URL
          document.body.removeChild(tempLink);
          window.URL.revokeObjectURL(url);
      });
      }
      else{
        setUrlAffichage(URL_PREFIX+'ged/telechargerPieceJointe?nom='+element.url)
        setVisiblePDFWindow(true);
        setTitreFenetre("AFFICHAGE DE LA PIECE : "+element.libelle);
        setSelectedElement(element);
      }
        
      };

  const handleAjoutPiece=()=>{
        setVisibleImporterFichierWindow(true);
        setTitreFenetre("IMPORTER DES PIECES POUR LE COURRIER : "+item.reference);
      };
      
  const handletoggleDelete=(rowData)=>{
    if(rowData.utilisateur_id!==currentuser.id){
      toastError.current.show({severity:'error', summary: 'Echec', detail:"Attention ! Seul le propriétaire de ce fichier peut le supprimer.",  sticky: true});
    }
    else{
      confirmDialogData(toastCF,"Voulez-vous vraiment supprimer cette pièce ?",toggleDialog,"Suppression",rowData);
    }
  } ; 
  
  const afficher = (rowData) => {
    return <Button type="button" icon='pi pi-eye' className="p-button-sm p-button-text" style={{backgroundColor:"#AD522D",color:"#FFFFFF"}} onClick={() => afficherCourrier(rowData)} />;
};
  
  const gridButton = (rowData) => {
        return <Button type="button" icon='pi pi-trash' className="p-button-sm p-button-text" style={{backgroundColor:"#AD522D",color:"#FFFFFF"}} onClick={() => handletoggleDelete(rowData)} />;
  };

  const toggleDialog = (choix,typeConfirme,rowData) => {
    if(choix==='oui')
    {
      switch(typeConfirme)
      {
        case "Suppression":
          let url=URL_PREFIX+'generic/supprimer';
          sendFormInfos(url,rowData.id,'Suppression effectuée avec succès');
          break;
        default:
          break;
      }
    }
    toastCF.current.clear();
  };

  const sendFormInfos=(url,ids,message)=>{
    if(ids!==""){
      var formData = new FormData();
      formData.append("lastUserId", currentuser.id);
      formData.append("ids", ids);
      formData.append("classe", "gec.PieceJointe");
      SendFormData(url,formData).then((r)=>{
        if(r.success){
          toast.current.show({severity:'success', summary: 'Success', detail:(message?message:r.message), life: 3000});
          GetDataOnce(urlPieces).then((rpiece)=>{setValeur(rpiece.data);});
        }
        else
          toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
      }) 
    }
  }

  const onSelectionChange=(e)=>{
    setSelectedElement(e.value);
  };

  const templateUrl = (rowData) => {
    let ext=rowData.url.split(".").slice(-1)[0];
    
    return (ext==="pdf"?"pdf":((ext==="docx"||ext==="doc")?"word":( (ext==="xlsx"||ext==="xls")?"excel":(ext==="pptx"||ext==="ppt")?"Power Point":ext)));
    {/* <i className={'pi text-green-500 pi-file-'+(ext==="pdf"?"pdf":(ext==="docx"?"word":( (ext==="xlsx"||ext==="xls")?"excel":" ")))}> </i>; */}
    
  };

 
 
    const template = PaginatorTemplate;

    const headerElement = (
      <div >
          <span style={{ float:"left",fontSize:"20px",marginLeft:'5px',fontFamily:"Courrier New",color:"#AD522D"}}>{header}</span>
          <Button onClick={handleAjoutPiece} className="p-button-sm p-button-text" label="Nouvelle Pièce" icon="pi pi-plus-circle" style={{width:'160px', float:"right",fontSize:"16px",
          marginRight:'20px',backgroundColor:"#AD522D",fontFamily:"Courrier New",color:"#FFFFFF",fontWeight:"bold"}}/> 
      </div>
      );

    return (  
    <Dialog header={headerElement} visible={visibilite} style={styleFenetre} 
        onHide={handleOnhide} position="top">
        {visiblePDFWindow&&<PdfQRCodeWindow header={titreFenetre} visibilite={visiblePDFWindow}  urlAffichage={urlAffichage}
        handleOnhide={handleOnhidePDFpWindow} styleWindow={{ width: '85%',height:'100%'}} formatAffichage="file" 
        nomFichier={selectedElement.libelle}/>}
        
        {visibleImporterFichierWindow&&<ImporterFichierWindow id={item.id} header={titreFenetre} handleOnhide={handleOnhideImporterFichierWindow} visibilite={visibleImporterFichierWindow} 
        classe={classe} currentuser={currentuser} />}
        
        <Toast ref={toast} />
        <Toast ref={toastCF} position="top-center" />
        <Toast ref={toastError} position="top-center" style={{width:"50%",fontSize:"20px"}}/>
        <div className="card">
          <DataTable value={valeur} dataKey="id" size="small" stripedRows showGridlines style={{textWrap: "pretty"}}
           paginatorClassName="justify-content-end" removableSort paginatorPosition='top'
           paginator paginatorTemplate={template} first={first} rows={rows} onPage={onCustomPage}
            className="mt-1" rowClassName="grille-row-affichage"  selectionMode="single" 
           selection={selectedElement} onSelectionChange={onSelectionChange} 
             emptyMessage="Aucun élément trouvé."  >

              <Column header="N°" body={(_, { rowIndex }) => rowIndex + 1} style={{width: '3%'}}/>
              <Column field="libelle" header="Nom des fichiers" style={{minWidth:'43%'}}/>
              <Column field="utilisateur" header="Ajoutée par" style={{minWidth:'20%'}}/>
              <Column field="dateAjout" header="Ajouter le" style={{minWidth:'15%'}} />
              {/* <Column field="nature" header="Nature" style={{minWidth:'10%'}}/> */}
              
              <Column field="url" header="Nature" style={{minWidth:'10%'}} body={templateUrl}/>
              <Column  header="" body={afficher} style={{width:'3%'}}/>
              <Column  header="" body={gridButton} style={{width:'3%'}}/>
          </DataTable>
        </div>
        
    </Dialog>
    );
}
 
export default AffichagePiecesJointeWindow;
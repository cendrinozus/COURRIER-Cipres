import { Dialog } from 'primereact/dialog';
import { useState,useEffect,useRef } from 'react';
import GetFileData from '../dal/GetFileData';
/* import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix'; */
/* import FileViewer from 'react-file-viewer'; */

const PdfQRCodeWindow = ({header,visibilite,handleOnhide,urlAffichage,styleWindow,formatAffichage,nomFichier}) => { 
  
    const viewer = useRef(null);
    const [valeur,setValeur]=useState(null);

    
    const typeDoc = urlAffichage.split('.').slice(-1)[0];
  
   

  
   
    
  useEffect (()=>{
        if(formatAffichage==='file'){
            GetFileData(urlAffichage).then((r)=>{ 
                setValeur(URL.createObjectURL(r));
            });
            
        }
            
       /*  else if(formatAffichage==='qrcode')
            GetDataOnce(urlAffichage).then((r)=>{ 
                if(r.success){
                    GetFileData(URL_PREFIX+'ged/telechargerQrcode?nom='+header.split(':')[1].trim()+'.pdf')
                    .then((r)=>{ setValeur(URL.createObjectURL(r))});
                }
            });  */
    },[urlAffichage,formatAffichage,typeDoc]); 



    return (  
    <Dialog header={header}  visible={visibilite} style={styleWindow} 
        onHide={handleOnhide} position="top">
        
        <embed src={valeur + "#toolbar=0#view=fitH"}  height="100%" width="100%"/>
       {/* {["docxx"].includes(typeDoc)&&
            <FileViewer  fileType={typeDoc}  filePath={urlAffichage}   height="100%" width="100%"/>}  */} 
 
 
      
    </Dialog>
    
    ); 

    
}
 
export default PdfQRCodeWindow;
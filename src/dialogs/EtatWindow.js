import { Dialog } from 'primereact/dialog';
import { useState,useEffect } from 'react';
import GetReportData from '../dal/GetReportData';
import { URL_ETAT } from '../config/url-prefix';

const EtatWindow = ({header,visibilite,handleOnhide,urlAffichage,styleWindow}) => { 
  
    const [valeur,setValeur]=useState(null);
    useEffect (()=>{
        
        GetReportData(urlAffichage).then((r)=>{
            setValeur(URL.createObjectURL(r));
            
            
        });
        
    },[urlAffichage]);

   
 

    return (  
    <Dialog header={header}  visible={visibilite} style={styleWindow} 
        onHide={handleOnhide} position="top">
           
        <embed  src={valeur + "#toolbar=0#view=fitH"} type="application/pdf" height="100%" width="100%"/>
       
        
    </Dialog>
    );
}
 
export default EtatWindow;
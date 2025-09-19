import React, { useRef,useState,useEffect } from 'react';
import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog';
import { Button as KButton } from '@progress/kendo-react-buttons';
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';
import SendFormData from '../dal/SendFormData';
import GetFileData from '../dal/GetFileData';
import AffichagePiecesJointeWindow from './AffichagePiecesJointeWindow';
import AffectationCourrierWindow from './AffectationCourrierWindow';
import CommenterCourrierWindow from './CommenterCourrierWindow';
import { Badge } from 'primereact/badge';


const VisualiserCourrierWindow = ({header,visibilite,handleOnhide,typeForm,currentuser,lecourrier}) => {
  const toast = useRef(null);
  const toastError = useRef(null);
  const classe=typeForm.startsWith("MesArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart";
  const urlCourrier=URL_PREFIX+'generic/lister?classe='+classe+'&id='+lecourrier.id;
  const urlAffichagePiece=URL_PREFIX+'generic/lister?vue=vue_gec_piece_jointe&'+((typeForm.startsWith("MesArrivee"))?'courrierArrivee_id':'courrierDepart_id')+'='+lecourrier.id+'&lastRecords=100&start=0';
  const [valeur,setValeur]=useState(null);
  const [trace,setTrace]=useState(null);
  const [visibleAffectationCourrierWindow,setVisibleAffectationCourrierWindow]=useState(false);
  const [visibleCommenterCourrierWindow,setVisibleCommenterCourrierWindow]=useState(false);
  const [visibleAffichagePieceJointeWindow,setVisibleAffichagePieceJointeWindow]=useState(false);
  const [titreFenetre,setTitreFenetre]=useState("");
  const [totalPJ,setTotalPJ]=useState(0);
  

   
 
 
  useEffect (()=>{
    GetFileData(URL_PREFIX+'ged/telechargerLeCourrier?nom='+lecourrier.url+".pdf&"+
    "id="+lecourrier.id+"&classe="+classe+"&lastUserId="+currentuser.id).then((r)=>{ 
      setValeur(URL.createObjectURL(r));
    });

    GetDataOnce(urlCourrier).then((rP)=>{
      setTrace(rP.data[0].trace)
    });
    GetDataOnce(urlAffichagePiece).then((rP)=>{
      setTotalPJ(rP.total)
    });
  
  },[urlAffichagePiece,currentuser.id,lecourrier.id,lecourrier.url,urlCourrier,classe,trace]);
 



 const onLibererCourrier=()=>{
    let url=URL_PREFIX+'gec/libererCourriers'
    sendFormInfos(url,lecourrier.id,'Enregistrement effectué avec succès');
 };


 const onOuvrirPieceJointe=()=>{
  setVisibleAffichagePieceJointeWindow(true);
  setTitreFenetre("LISTE DES PIECES DU COURRIER : "+lecourrier.reference);
 };

 const onCommenterCourrier=()=>{
  setVisibleCommenterCourrierWindow(true);
 };

 const onTransfererCourrier=()=>{
  if(trace.includes('Commenté par : <font color="#256FBC">'+currentuser.civilite+" "+currentuser.nom+" "+currentuser.prenoms))
    {
      setTitreFenetre("COURRIER N° : "+lecourrier.reference);
      setVisibleAffectationCourrierWindow(true);
    }
  else{
    toastError.current.show({severity:'error', summary: 'Echec', detail:"Attention ! Vous devez laisser un commentaire.",  sticky: true});
  }
 };

 
  const handleOnhideCommenterCourrierWindow=()=>{
    setTrace("");
    GetDataOnce(urlCourrier).then((rP)=>{
      setTrace(rP.data[0].trace)
    });
    setVisibleCommenterCourrierWindow(false);
  };

  const handleOnhidePieceJointe=()=>{
    setVisibleAffichagePieceJointeWindow(false);
  };

  const handleOnhideAffectationCourrier=(idCollaborateurs,idGroupesCollaborateurs)=>{
    if((idCollaborateurs || idGroupesCollaborateurs))
      {
        let url=URL_PREFIX+"gec/transfererCourriers?classe="+classe+"&idUtilisateur="+ 
          currentuser.id+'&idCourriers='+lecourrier.id+"&idGroupesCollaborateurs="+idGroupesCollaborateurs+
          "&idCollaborateurs="+idCollaborateurs;
        sendDataInfos(url,'');
      }
    setVisibleAffectationCourrierWindow(false);
  };

  const sendDataInfos=(url,message)=>{
    GetDataOnce(url).then((r)=>{
      if(r.success){
        toast.current.show({severity:'success', summary: 'Success', detail:(message?message:r.message), life: 3000});
      }
      else
        toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
    }) 
  }

  const sendFormInfos=(url,ids,message)=>{
    if(ids!==""){
      var formData = new FormData();
      formData.append("idUtilisateur", currentuser.id);
      formData.append("ids", ids);
      formData.append("classe",classe);
      SendFormData(url,formData).then((r)=>{
        if(r.success){
          toast.current.show({severity:'success', summary: 'Success', detail:(message?message:r.message), life: 3000});
        
        }
        else
          toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
      }) 
    }
  };

  



    return ( 
      <div>
         {visibleAffectationCourrierWindow&&<AffectationCourrierWindow header={titreFenetre}  visibilite={visibleAffectationCourrierWindow} 
           handleOnhide={handleOnhideAffectationCourrier}  currentuser={currentuser}  typeAffectation={"Multiple"}/>}

        {visibleCommenterCourrierWindow&&<CommenterCourrierWindow  visibilite={visibleCommenterCourrierWindow} 
          handleOnhide={handleOnhideCommenterCourrierWindow} typeForm={typeForm} currentuser={currentuser} id={lecourrier.id}/>}
        
        {visibleAffichagePieceJointeWindow&&<AffichagePiecesJointeWindow header={titreFenetre}  visibilite={visibleAffichagePieceJointeWindow} 
           handleOnhide={handleOnhidePieceJointe} urlPieces={urlAffichagePiece} currentuser={currentuser} 
           classe={classe} item={lecourrier}/>}

        <Dialog header={header} visible={visibilite} style={{ width: '100%',height:'100%',fontFamily:"'Courier New', Courier, monospace"}} 
          onHide={handleOnhide} position="top"  modal  contentStyle={{ height: '100%' }}>
          <Toast ref={toast} />
          <Toast ref={toastError} position="top-center" style={{width:"50%",fontSize:"20px"}}/>
          <div className='Annoter-left'>
            <embed src={valeur + "#toolbar=0#view=fitH"} type="application/pdf" style={{width:'100%',height:"100%"}} />
          </div>
          <div className='Annoter-right'>
           
              
              <div className="field" style={{overflow:'auto', height:'92%',width:'100%'}}>
                <label className='LabelDeTitre' style={{width:'100%',fontSize:"25px",textAlign:"center"}}> Traces du Courrier </label>
                <div  dangerouslySetInnerHTML={{ __html:  trace }} style={{ width: '100%',float:'left'}} />
              </div>

              <div  style={{fontSize:"10px",width:"100%"}}>
                <KButton className="p-overlay-badge" id="nature" name="nature" style={{width:'110px', float:"left",fontSize:"12px",marginRight:'5px'}}
                  onClick={()=>onOuvrirPieceJointe()} type="button">Pièces Jointes<Badge  value={totalPJ} severity="danger"></Badge></KButton>

                <KButton id="nature" name="nature" disabled={typeForm.endsWith("Archive")}
                  style={{width:'90px', float:"left",fontSize:"12px",marginRight:'5px'}} 
                  onClick={()=>onLibererCourrier()} type="button">Libérer</KButton>

                <KButton id="nature" name="nature"  disabled={typeForm.endsWith("Archive")}
                  style={{width:'100px', float:"left",fontSize:"12px",marginRight:'5px'}} 
                  onClick={()=>onCommenterCourrier()} type="button">Commenter</KButton>

                <KButton id="nature" name="nature"  disabled={typeForm.endsWith("Archive")}
                  style={{width:'100px', float:"left",fontSize:"12px",marginRight:'5px'}} 
                  onClick={()=>onTransfererCourrier()} type="button">Transférer</KButton>
              
              </div>
              
            
          </div>

          
        </Dialog>
      </div>
        
     );
}
 
export default VisualiserCourrierWindow;
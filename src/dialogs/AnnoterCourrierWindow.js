import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { MultiSelect } from 'primereact/multiselect';
import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { Badge } from 'primereact/badge';
import { Button as KButton } from '@progress/kendo-react-buttons';
import { Calendar } from 'primereact/calendar';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';
import SendFormData from '../dal/SendFormData';
import GetFileData from '../dal/GetFileData';
import {  confirmDialog } from '../config/mainFunctions';
import { InputTextarea } from 'primereact/inputtextarea';
import AffectationCourrierWindow from './AffectationCourrierWindow';
import AffichagePiecesJointeWindow from './AffichagePiecesJointeWindow';


const AnnoterCourrierWindow = ({header,visibilite,handleOnhide,typeForm,currentuser,id}) => {
  const toast = useRef(null);
  const toastCF = useRef(null);
  
  const classe=typeForm.startsWith("MesArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart";
  const urlAffichage=URL_PREFIX+"generic/lister?classe="+classe+"&id="+id;
  const urlAnnotations=URL_PREFIX+"generic/lister?classe=generic.Parametre&code=P31";
  const urlAffichagePiece=URL_PREFIX+'generic/lister?vue=vue_gec_piece_jointe&'+((typeForm.startsWith("MesArrivee"))?'courrierArrivee_id':'courrierDepart_id')+'='+id+'&lastRecords=100&start=0';
  const valeurInitial={ commentaire:' ',annotation:null,dateEcheance:null,reference:""};
  const [valeur,setValeur]=useState(null);
  const [annotations, setAnnotations] = useState([]);
  const [selectedAnnotations, setSelectedAnnotations] = useState(null);
  const [visibleAffectationCourrierWindow,setVisibleAffectationCourrierWindow]=useState(false);
  const [idGroupesCollaborateurs,setidGroupesCollaborateurs]=useState("");
  const [idCollaborateurs,setidCollaborateurs]=useState(""); 
  const [affichageCollabo,setAffichageCollabo]=useState("");
  const [visibleAffichagePieceJointeWindow,setVisibleAffichagePieceJointeWindow]=useState(false);
  const [titreFenetre,setTitreFenetre]=useState("");
  const [totalPJ,setTotalPJ]=useState(0);
  
  /* console.log("dddddddddddddddddd");
  console.log(urlAffichage); */

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (selectedAnnotations===null || selectedAnnotations.length===0) {
            errors.annotation = 'Vous devez ajouter une annotation.';
          } 
          
          return errors;
      },
      onSubmit: (data) => {
        if(affichageCollabo!==""){
          sendData(data);
        }
        else{
          confirmDialog(toastCF,"Attention ! Vous n'avez Sélectionné Aucun Collaborateur. \n\r Continuer ?",toggleDialog,"Transfert");
        }
        
        
      }
  });
  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };

  
 
 
  useEffect (()=>{

    GetDataOnce(urlAnnotations).then((rN)=>{
      setAnnotations(JSON.parse(rN.data[0].valeur))
      GetDataOnce(urlAffichage).then((rP)=>{
        formik.setFieldValue('reference',rP.data[0].reference);
        ouvrirFichier(rP.data[0]);

        GetDataOnce(urlAffichagePiece).then((rP)=>{
          setTotalPJ(rP.total)
        });
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[urlAffichage,typeForm]);
 

  const toggleDialog = (choix,typeConfirme) => {
    if(choix==='oui')
    {
      switch(typeConfirme)
      {
        case "Transfert":
          sendData(formik.values);
          break;
        default:
          break;
      }
    }
    toastCF.current.clear();
  };

  const sendData=(data)=>{
    var formData = new FormData();
    let url=URL_PREFIX+'gec/annoterCourriers';
    formData.append("classe", classe);
    formData.append("commentaireAnnotation", data.commentaire);
    formData.append("idCourriers", id); 
    let lesAnnotation=""
    if(selectedAnnotations.length>0){
      for (let i = 0; i <selectedAnnotations.length; i++) {
        lesAnnotation+=selectedAnnotations[i].libelle+"-";
      }
    }
    formData.append("annotation", lesAnnotation.slice(0, -1));
    if(data.dateEcheance)
      formData.append("dateEcheance", data.dateEcheance.toLocaleDateString());
    
    
    formData.append("idCollaborateurs",idCollaborateurs);
    formData.append("idGroupesCollaborateurs",idGroupesCollaborateurs);
    formData.append("idUtilisateur",currentuser.id);
    
      //envoi base de donnee
    SendFormData(url,formData).then((r)=>{
      if(r.success){
          toast.current.show({severity:'success', summary: 'Success', detail:'Enregistrement effectué avec succès', life: 2000});
      }
      else
        toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
      handleOnhide(); 
    })
  }

  const ouvrirFichier=(Courrier)=>{
    GetFileData(URL_PREFIX+'ged/telechargerLeCourrier?nom='+Courrier.url+".pdf&"+
      "id="+Courrier.id+"&classe="+classe+"&lastUserId="+currentuser.id).then((r)=>{ 
      setValeur(URL.createObjectURL(r));
      });
     
   };
 const handleChange=(e,editor)=>{
  const data=editor.getData();
  formik.setFieldValue('commentaire',data);
 };

 const onLibererCourrier=()=>{
  let url=URL_PREFIX+'gec/libererCourriers'
  sendFormInfos(url,id,'Enregistrement effectué avec succès');
};

const sendFormInfos=(url,ids,message)=>{
  if(ids!==""){
    var formData = new FormData();
    formData.append("idUtilisateur", currentuser.id);
    formData.append("ids", ids);
    formData.append("classe", classe);
    SendFormData(url,formData).then((r)=>{
      if(r.success){
        toast.current.show({severity:'success', summary: 'Success', detail:(message?message:r.message), life: 3000});
      
      }
      else
        toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
    }) 
  }
};

const onOuvrirPieceJointe=()=>{
setVisibleAffichagePieceJointeWindow(true);
setTitreFenetre("LISTE DES PIECES DU COURRIER : "+formik.values.reference);
};


 const  onSelectionAnnotationChange=(e)=>{;
  setSelectedAnnotations(e.value);
 };

 

 const onAffectationCourrier=()=>{
  setVisibleAffectationCourrierWindow(true);
 };

 
  

  const handleOnhideAffectationCourrier=(idCollaborateurs,idGroupesCollaborateurs,affichageCollabo)=>{
    setidCollaborateurs(idCollaborateurs);
    setidGroupesCollaborateurs(idGroupesCollaborateurs);
    setAffichageCollabo(affichageCollabo);
    setVisibleAffectationCourrierWindow(false);
  };

  const handleOnhidePieceJointe=()=>{
    setVisibleAffichagePieceJointeWindow(false);
  };


  const headerElement = (
    <div >
        <span style={{ float:"left",fontSize:"20px",marginLeft:'5px'}}>{header}</span>
        <KButton className="p-overlay-badge" id="nature" name="nature" style={{width:'110px', float:"right",fontSize:"13px",marginRight:'10px'}}
                  onClick={()=>onOuvrirPieceJointe()} type="button">Pièces Jointes<Badge  value={totalPJ} severity="info"></Badge></KButton>

        <KButton id="nature" name="nature"
          style={{width:'90px', float:"right",fontSize:"13px",marginRight:'5px'}} 
          onClick={()=>onLibererCourrier()} type="button">Libérer</KButton>
    </div>
    );


    return ( 
      <div> 
        
        {visibleAffichagePieceJointeWindow&&<AffichagePiecesJointeWindow header={titreFenetre}  visibilite={visibleAffichagePieceJointeWindow} 
           handleOnhide={handleOnhidePieceJointe} urlPieces={urlAffichagePiece} currentuser={currentuser} 
           classe={classe} item={formik.values}/>}
           
        {visibleAffectationCourrierWindow&&<AffectationCourrierWindow header={"COURRIER N° "+formik.values.reference} visibilite={visibleAffectationCourrierWindow} 
           handleOnhide={handleOnhideAffectationCourrier}  currentuser={currentuser} typeAffectation={"Multiple"}/>}

        <Dialog header={headerElement} visible={visibilite} style={{ width: '100%',height:'100%'}} 
          onHide={handleOnhide} position="center"  modal  contentStyle={{ height: '100%' }} >
          <Toast ref={toast} />
          <Toast ref={toastCF} position="top-center" />
          <div className='Annoter-left'>
            <embed src={valeur + "#toolbar=0#view=fitH"} type="application/pdf" style={{width:'100%',height:"100%"}}
             />
          </div>
          <div className='Annoter-right'>
            <form onSubmit={formik.handleSubmit}  className="p-fluid"  style={{height:"100%"}}>
              <div   style={{width:'100%', float:"left"}}>
                <label className='LabelDeTitre'>Annotations </label>
                <MultiSelect id="annotation" name="annotation" value={selectedAnnotations} onChange={(e) => onSelectionAnnotationChange(e)} options={annotations} optionLabel="libelle" display="chip"
                  placeholder="Annotations" maxSelectedLabels={3}  />
                {getFormErrorMessage('annotation')}
              </div>
              <div   style={{width:'100%', float:"left", marginBottom:"5px"}}>
                <label className='LabelDeTitre'>Date échéance </label>
                <Calendar className='calendar' id="dateEcheance" value={formik.values.dateEcheance} 
                  onChange={(e)=>(formik.setFieldValue("dateEcheance",e.value))} dateFormat="dd/mm/yy" showIcon showButtonBar/>
              </div>
              <div className="field">
                <label className='LabelDeTitre' style={{width:'160px', float:"left"}}>Transférer à : </label>
                <Button id="transferer" name="transferer"
                  style={{width:'20px',height:"20px", float:"left",fontSize:"12px",marginRight:'5px',backgroundColor:"#AD522D",color:"#FFFFFF"}} 
                  onClick={()=>onAffectationCourrier()} type="button">+</Button>
                <InputTextarea id="collaborateur" name="collaborateur" value={affichageCollabo}  style={{height:'14vh',fontWeight:"bold",fontSize:"14px", fontFamily:"CourierNew"}} />
              </div>
              

              <div className="field" style={{overflow:'auto',width:'100%'}}>
                <div className="field" style={{overflow:'auto', height:'25vh',width:'100%'}}>
                  Commentaires
                  <CKEditor id='commentaire' name='commentaire'  editor={ClassicEditor} data={formik.values.commentaire} 
                  onChange={handleChange}  />
                  {getFormErrorMessage('commentaire')}
                </div>
                <div  className="field">
                    <Button type='submit' label="Valider" 
                    style={{width:'100px',float:'right',height:"30px",backgroundColor:"#AD522D",color:"#FFFFFF",fontWeight:"bold"}} />
                </div>
              </div>

              
            </form>
          </div>

          
        </Dialog>
      </div>
        
     );
}
 
export default AnnoterCourrierWindow;
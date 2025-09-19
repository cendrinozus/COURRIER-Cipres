import React, { useRef } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { URL_PREFIX } from '../config/url-prefix';
import SendFormData from '../dal/SendFormData';
import {  confirmDialog } from '../config/mainFunctions';


const CommenterCourrierWindow = ({visibilite,handleOnhide,typeForm,currentuser,id}) => {
  const toast = useRef(null);
  const toastCF = useRef(null);
  

  const valeurInitial={ commentaire:' '};
  
  /* console.log("dddddddddddddddddd");
  console.log(urlAffichage); */

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (data.commentaire.trim()==="") {
            errors.commentaire = 'Vous devez ajouter un commentaire.';
          } 
          
          return errors;
      },
      onSubmit: (data) => {
        confirmDialog(toastCF,"Attention ! Voulez-vous vraiment enregistrer le commentaire? \n\r Action irréversible.",toggleDialog,"Commentaire");
        
      }
  });
  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };

  
 
 


  const toggleDialog = (choix,typeConfirme) => {
    if(choix==='oui')
    {
      switch(typeConfirme)
      {
        case "Commentaire":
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
    let url=URL_PREFIX+'gec/commenterCourriers';
    formData.append("classe", ((typeForm.startsWith("MesArrivee"))?"gec.CourrierArrivee":"gec.CourrierDepart"));
    formData.append("annotation", data.commentaire);
    formData.append("ids", id); 
    formData.append("utilisateurId",currentuser.id);
    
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


 const handleChange=(e,editor)=>{
  const data=editor.getData();
  formik.setFieldValue('commentaire',data);
 }



 
  

 


    return ( 
      <div> 
        
        
      
        <Dialog header={"COMMENTAIRE"} visible={visibilite} style={{ width: '55%',height:'50%'}} 
          onHide={handleOnhide} position="center"  modal  contentStyle={{ height: '100%' }} >
          <Toast ref={toast} />
          <Toast ref={toastCF} position="top-center" />
          <form onSubmit={formik.handleSubmit}  className="p-fluid"  style={{height:"100%"}}>
              
                
            <div className="field" style={{overflow:'auto', height:'200px',width:'100%'}}>
            {getFormErrorMessage('commentaire')}
              <CKEditor id='commentaire' name='commentaire'  editor={ClassicEditor} data={formik.values.commentaire} 
              onChange={handleChange} style={{ height:'200px',width:'100%'}} />
             
            </div>
            <div  className="field">
                <Button type='submit' label="ENREGISTRER" 
                style={{width:'150px',float:'right',height:"30px",backgroundColor:"#AD522D",color:"#FFFFFF",fontWeight:"bold"}} />
            </div>
              
            </form>

          
        </Dialog>
      </div>
        
     );
}
 
export default CommenterCourrierWindow;
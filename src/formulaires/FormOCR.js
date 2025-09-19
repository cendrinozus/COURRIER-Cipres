import React, { useRef,useState } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';


const FormOCR = ({id,currentuser,typeform}) => {
  const toast = useRef(null);
  const urlExtraction=URL_PREFIX+'gec/extraireCourrier?id='+id+'&lastUserId='+currentuser.id+'&typeCourrier='+typeform;
  const valeurInitial={ observation:"",numPage:1 };
  const [loadingExtraction,setloadingExtraction]=useState(false);

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.numPage) {
              errors.numPage = 'Le numéro de page est requis.';
          }
          return errors;
      },
      
  });
  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };
 
 
 
  const onExtractionClick = () => {
    setloadingExtraction(true);
    GetDataOnce(urlExtraction+'&numPageOcr='+formik.values.numPage.toString()).then((reponse)=>{
      if(reponse.success)
        formik.setFieldValue('observation',reponse.contenu);
      setloadingExtraction(false);
    });
  };
 
  const handleChange=(e,editor)=>{
    const data=editor.getData();
    formik.setFieldValue('observation',data);
   };

   const onNumPageChange = (e) => {
    formik.setFieldValue('numPage',e.value);
  };
 


    return ( 
      <div> 
        <Toast ref={toast} />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          
          
          <div className="field" >
            <label className='LabelDeTitre' style={{width:'100%'}}> NUMEROE DE LA PAGE A EXTRAIRE PAR OCR *</label>
            <InputNumber name="numPage" inputId="horizontal" value={formik.values.numPage} onValueChange={onNumPageChange} 
              showButtons buttonLayout="horizontal" decrementButtonClassName="p-button-danger" incrementButtonClassName="p-button-success" 
              incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" style={{width:'130px'}}/>
            <Button type='button' label="EXTRAIRE" icon="k-icon k-i-categorize" loading={loadingExtraction} 
              onClick={onExtractionClick} style={{width:'150px',marginLeft:'10px',backgroundColor:"#AD522D",color:"#FFFFFF",fontWeight:"bold"}} />
          </div>
          <div className="field" style={{width:'100%'}}>
            <label className='LabelDeTitre'>Contenu</label>
            <span className="p-float-label" style={{overflow:'auto',height:'50vh',width:'100%'}}>
              <CKEditor  id='observation' name='observation'  editor={ClassicEditor} data={formik.values.observation===null?" ":formik.values.observation} 
              onChange={handleChange}   />
            </span>
          </div>
          
      </form>
      </div>
        
     );
}
 
export default FormOCR;
import React, { useRef,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';
import SendData from '../dal/SendData';


const EditWindow = ({header,visibilite,urlAffichage,handleOnhide,styleWindow,typeForm,classe,id}) => {
  const toast = useRef(null);
  const valeurInitial={ text:''};
  

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.text) {
            errors.text = 'Vous devez ajouter un texte.';
          } 
          
          return errors;
      },
      onSubmit: (data) => {
        let infosToSend={classe:classe,annotation:data.text,id:id}
          let url=URL_PREFIX+'generic/modifier';
          //envoi base de donnee
          SendData(url,infosToSend).then((r)=>{
            if(r.success)
              toast.current.show({severity:'success', summary: 'Success', detail:'Enregistrement effectué avec succès', life: 2000});
            else
              toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
             
            })
          formik.resetForm();
      }
  });
  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };
 
 
  useEffect (()=>{
    GetDataOnce(urlAffichage).then((rP)=>{
      formik.setFieldValue('text',rP.data[0].annotation);
      if(typeForm==="CourrierArrivee"||typeForm==="MesCourriers"){
        
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[urlAffichage,typeForm]);
 
 const handleChange=(e,editor)=>{
  const data=editor.getData();
  formik.setFieldValue('text',data);
 }
 


    return ( 
      <div> 
        <Dialog header={header} visible={visibilite} style={styleWindow} 
          onHide={handleOnhide} position="top"  modal  contentStyle={{ height: '100%' }}>
          <Toast ref={toast} />
          <form onSubmit={formik.handleSubmit}  className="p-fluid">
            <div className="field">
              <span className="p-float-label">
                <CKEditor id='text' name='text'  editor={ClassicEditor} data={formik.values.text} 
                onChange={handleChange}  style={{width:'80%',height:"300px"}}/>
              </span>
              {getFormErrorMessage('conteneur')}
            </div>
            {typeForm!=="MesCourriers"&&
            (<div className="k-form-buttons">
              <Button type="submit" label="Enregistrer" className="mt-2" />
            </div>)}
          </form>
        </Dialog>
      </div>
        
     );
}
 
export default EditWindow;
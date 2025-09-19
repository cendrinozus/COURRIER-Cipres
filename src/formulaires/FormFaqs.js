import React, { useRef ,useEffect  } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { URL_PREFIX } from '../config/url-prefix';
import { InputText } from 'primereact/inputtext';
import SendFormData from '../dal/SendFormData';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { classNames } from 'primereact/utils';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { Button } from 'primereact/button';
import GetDataOnce from '../dal/GetDataOnce';


const FormFaqs = ({id,currentuser,modeFormulaire,typeform}) => {
    const toast = useRef(null);
    const UrlForm=URL_PREFIX+'generic/lister?classe=generic.'+typeform+'&id='+id.toString();
    const valeurInitial={ module: "",question: "",reponse: ""};
   
    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.module) {
              errors.module = 'Le module est requis.';
          }
          if (!data.question) {
              errors.question = 'La question est requise.';
          }
          
          return errors;
      },
      onSubmit: (data) => {
          
        var formData = new FormData();
        let url=URL_PREFIX+'generic/ajouter';
        formData.append("classe",'generic.AideFaq');  
        for(let valeur in data){
          if(data[valeur]!==null)
            formData.append(valeur, data[valeur]);
        }  
        formData.append("lastUserId",currentuser.id);
        if(modeFormulaire==="U"){ //en cas de modification
          url=URL_PREFIX+'generic/modifier';
        }
        else if(modeFormulaire==="D")
          formData.append("id", -1);
  
        
       
        //envoi base de donnee
        SendFormData(url,formData).then((r)=>{
          if(r.success)
            toast.current.show({severity:'success', summary: 'Success', detail:'Enregistrement effectué avec succès', life: 2000});
          else
            if(r.message)
              toast.current.show({severity:'error', summary: 'Echec', detail:r.message, life: 7000});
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
    if(id!==-1){
      GetDataOnce(UrlForm).then((rCT)=>{
        formik.setValues(rCT.data[0]);//assignation au formulaire
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[id,UrlForm]);

  const handleChange=(e,editor)=>{
    const data=editor.getData();
    formik.setFieldValue('reponse',data);
   }

    return ( 
      <div> 
        <Toast ref={toast} />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Module *</label>
            <InputText id="module" name="module" value={formik.values.module} onChange={formik.handleChange} autoFocus 
            className={classNames({ 'p-invalid': isFormFieldValid('module') })} />
            {getFormErrorMessage('module')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Question *</label>
            <InputText id="question" name="question" value={formik.values.question} onChange={formik.handleChange}  
            className={classNames({ 'p-invalid': isFormFieldValid('question') })} />
            {getFormErrorMessage('question')}
          </div>

          <div className="field" style={{overflow:'auto', height:'200px',width:'100%'}}>
            {getFormErrorMessage('reponse')}
              <CKEditor id='reponse' name='reponse'  editor={ClassicEditor} data={formik.values.reponse} 
              onChange={handleChange} style={{ height:'200px',width:'100%'}} />
             
          </div>
          
          {modeFormulaire==='V'?'':(<div className="k-form-buttons">
          <Button type="submit" label="Enregistrer" className="mt-2" />
          </div>)}
          
      </form>
        
      </div>
        
     );
}
 
export default FormFaqs;
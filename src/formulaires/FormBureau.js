import React, { useRef,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { classNames } from 'primereact/utils';
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';
import SendFormData from '../dal/SendFormData';


const FormBureau = ({id,currentuser,modeFormulaire,typeform}) => {
  const projet=URL_PREFIX;  
  const toast = useRef(null);
  const valeurInitial={ code:"",libelle: "",description: " "};
  const UrlSalle=projet+'generic/lister?classe=gec.'+typeform+'&id='+id.toString();

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.libelle) {
              errors.libelle = 'Le libelle est requis.';
          }
          if(!data.code) {
            errors.code = 'Le code est requis.';
          }

         
          return errors;
      },
      onSubmit: (data) => {
         
          var formData = new FormData();
            let url=URL_PREFIX+'generic/ajouter';
            formData.append("classe",'gec.'+typeform);  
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
    if(id!==-1){//en cas de modification ou de visualisation, on recupere le groupe
      GetDataOnce(UrlSalle).then((r)=>{
        formik.setValues(r.data[0]);//assignation au formulaire
      });
    }  
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[UrlSalle,id]);


 


    return ( 
      <div> 
        <Toast ref={toast} />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
         
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Code*</label>
            <InputText id="code" name="code" value={formik.values.code} onChange={formik.handleChange} autoFocus 
            className={classNames({ 'p-invalid': isFormFieldValid('code') })} />
            {getFormErrorMessage('code')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Libellé *</label>
            <InputText id="libelle" name="libelle" value={formik.values.libelle} onChange={formik.handleChange}  
            className={classNames({ 'p-invalid': isFormFieldValid('libelle') })} />
              {getFormErrorMessage('libelle')}
          </div>
          
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Description</label>
            <span className="p-float-label">
                <InputTextarea id="description" name="description" value={formik.values.description} onChange={formik.handleChange} />
            </span>
          </div>
          
          {modeFormulaire==='V'?'':(<div className="k-form-buttons">
          <Button type="submit" label="Enregistrer" className="mt-2" />
          </div>)}
          
      </form>
      </div>
        
     );
}
 
export default FormBureau;
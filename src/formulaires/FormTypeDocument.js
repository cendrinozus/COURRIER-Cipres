import React, { useRef,useEffect } from 'react';
import { Toast } from 'primereact/toast';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { URL_PREFIX } from '../config/url-prefix';
import { classNames } from 'primereact/utils';
import SendFormData from '../dal/SendFormData';
import { useFormik } from 'formik';
import GetDataOnce from '../dal/GetDataOnce';


const FormTypeDocument = ({id,currentuser,modeFormulaire,typeform}) => {
    
    const toast = useRef(null);
    const UrlForm=URL_PREFIX+'generic/lister?classe=ged.'+typeform+'&id='+id.toString();
    const valeurInitial={ nom: "",code: "",dureeDeVie: 999};
    
   

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.code) {
              errors.code = 'Le code est requis.';
          }
          if(!data.nom) {
            errors.nom = 'Le Libellé est requis.';
          }
          return errors;
      },
      onSubmit: (data) => {
          
          var formData = new FormData();
            let url=URL_PREFIX+'generic/ajouter';
            formData.append("classe",'ged.'+typeform);  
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
    
            if(data.profil)
              formData.set("profil_id", data.profil.id);
      
            formData.delete('profil');
     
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
  },[UrlForm,id]);

    return ( 
      <div> 
        <Toast ref={toast} />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          <div className="field">
            <label htmlFor="code" className={classNames({ 'p-error': isFormFieldValid('code') })}>Code *</label>
            <InputText id="code" name="code" value={formik.values.code} onChange={formik.handleChange} autoFocus 
                  className={classNames({ 'p-invalid': isFormFieldValid('code') })} />
                  
              {getFormErrorMessage('code')}
          </div>

          <div className="field">
          <label htmlFor="nom" className={classNames({ 'p-error': isFormFieldValid('nom') })}>Libellé *</label>
          <InputText id="nom" name="nom" value={formik.values.nom} onChange={formik.handleChange}  
                  className={classNames({ 'p-invalid': isFormFieldValid('nom') })} />
              {getFormErrorMessage('nom')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Durée De Vie *</label>
            <InputNumber name="dureeDeVie" inputId="horizontal" value={formik.values.dureeDeVie} 
              onValueChange={(e)=>( formik.setFieldValue('dureeDeVie',e.value))} 
              className={classNames({ 'p-invalid': isFormFieldValid('dureeDeVie') })}
              showButtons buttonLayout="horizontal" decrementButtonClassName="p-button-danger" incrementButtonClassName="p-button-success" 
              incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" style={{width:'140px'}}/>
            {getFormErrorMessage('dureeDeVie')}
          </div>

          
          
          {modeFormulaire==='V'?'':(<div className="k-form-buttons">
          <Button type="submit" label="Enregistrer" className="mt-2" />
          </div>)}
          
      </form>
        
      </div>
        
     );
}
 
export default FormTypeDocument;
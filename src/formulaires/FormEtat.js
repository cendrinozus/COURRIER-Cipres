import React, { useRef,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';
import { classNames } from 'primereact/utils';
import SendFormData from "../dal/SendFormData";
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';


const FormEtat = ({id,currentuser,modeFormulaire,typeform}) => {
   
  const toast = useRef(null);
  const valeurInitial={id:-1, libelle: "",codeDroit:" ",module:"",nom:"",parametres:" "};
  const UrlEtat=URL_PREFIX+'generic/lister?classe=generic.'+typeform+'&id='+id.toString();

  

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
        if (!data.module) {
          errors.module = "Le module est requis.";
        }
        if(!data.nom) {
          errors.nom = 'Le nom est requis.';
        }
        if(!data.libelle) {
          errors.libelle = 'Le libellé est requis.';
        }
  
          return errors;
      },
      onSubmit: (data) => {

        var formData = new FormData();
        let url=URL_PREFIX+'generic/ajouter';
       
        if(modeFormulaire==="U"){ //en cas de modification
          url=URL_PREFIX+'generic/modifier';
          formData.append("id", data.id);
        }
        else if(modeFormulaire==="D")
          formData.append("id", -1);

        formData.append("codeDroit", data.codeDroit);
        formData.append("libelle",  data.libelle);
        formData.append("module",  data.module);
        formData.append("nom",  data.nom);
        formData.append("parametres",  data.parametres);
        formData.append("lastUserId",currentuser.id);  
        formData.append("classe","generic."+typeform);
          
          
        SendFormData(url,formData).then((r)=>{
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
    if(id!==-1){//en cas de modification ou de visualisation, on recupere le sous rubrique
      GetDataOnce(UrlEtat).then((rD)=>{
        formik.setValues(rD.data[0]);//assignation au formulaire
      });
    } 

  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[UrlEtat,id]);

 


    return ( 
      <div> 
        <Toast ref={toast} />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Module*</label>
            <InputText id="module" name="module" value={formik.values.module} onChange={formik.handleChange} autoFocus 
            className={classNames({ 'p-invalid': isFormFieldValid('module') })} />
            {getFormErrorMessage('module')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Nom*</label>
            <InputText id="nom" name="nom" value={formik.values.nom} onChange={formik.handleChange} autoFocus 
            className={classNames({ 'p-invalid': isFormFieldValid('nom') })} />
            {getFormErrorMessage('nom')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Code Droit </label>
            <InputText id="codeDroit" name="codeDroit" value={formik.values.codeDroit} onChange={formik.handleChange}  
            className={classNames({ 'p-invalid': isFormFieldValid('codeDroit') })} />
            {getFormErrorMessage('codeDroit')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Libelle*</label>
            <InputText id="libelle" name="libelle" value={formik.values.libelle} onChange={formik.handleChange}  
            className={classNames({ 'p-invalid': isFormFieldValid('libelle') })} />
            {getFormErrorMessage('libelle')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Parametres</label>
            <InputTextarea id="parametres" name="parametres" value={formik.values.parametres} onChange={formik.handleChange}
            style={{width:'100%',minHeight:"200px"}} />
            {getFormErrorMessage('parametres')}
          </div>
          
          {modeFormulaire==='V'?'':(<div className="k-form-buttons">
          <Button type="submit" label="Enregistrer" className="mt-2" />
          </div>)}
          
      </form>
      </div>
        
     );
}
 
export default FormEtat;
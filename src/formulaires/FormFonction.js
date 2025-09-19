import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { classNames } from 'primereact/utils';
import SendFormData from "../dal/SendFormData";
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';


const FormFonction = ({id,currentuser,modeFormulaire,typeform}) => {
   
  const toast = useRef(null);
  const valeurInitial={id:-1, code:"",libelle: " ",entite:null};
  const UrlForm=URL_PREFIX+'generic/lister?classe=generic.'+typeform+'&id='+id.toString();
  const UrlEntite=URL_PREFIX+'generic/lister?classe=generic.Entite';
  const [entiteData, setEntiteData] = useState([]);

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.entite) {
              errors.entite = "L'entite est requise.";
          }
          if (!data.code) {
              errors.code = 'Le code est requis.';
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
        
        formData.append("code", data.code);
        formData.append("libelle",  data.libelle); 
        formData.append("entite_id",  data.entite.id);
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
    GetDataOnce(UrlEntite).then((rP)=>{//recupération des prolifl
      setEntiteData(rP.data);
      if(id!==-1){//en cas de modification ou de visualisation, on recupere le sous rubrique
        GetDataOnce(UrlForm).then((rS)=>{
          formik.setValues(rS.data[0]);//assignation au formulaire
          //assignation du profil au dropdown
          formik.setFieldValue('entite',rP.data.find((entite)=>(entite.id===rS.data[0].entite_id)) );
        });
      }  
    });

  // eslint-disable-next-line
  },[UrlForm,UrlEntite,id]);


 


    return ( 
      <div> 
        <Toast ref={toast} />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Structure *</label>
            <Dropdown id='entite' name='entite' value={formik.values.entite} options={entiteData} 
              onChange={(e)=>( formik.setFieldValue('entite',e.value))} optionLabel="libelle" filter showClear filterBy="libelle" 
              placeholder="Selectionner une entite"/>
            {getFormErrorMessage('entite')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Code*</label>
            <InputText id="code" name="code" value={formik.values.code} onChange={formik.handleChange} autoFocus 
            className={classNames({ 'p-invalid': isFormFieldValid('code') })} />
            {getFormErrorMessage('code')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Libelle*</label>
            <InputText id="libelle" name="libelle" value={formik.values.libelle} onChange={formik.handleChange}  
            className={classNames({ 'p-invalid': isFormFieldValid('libelle') })} />
              {getFormErrorMessage('libelle')}
          </div>
          
          
          {modeFormulaire==='V'?'':(<div className="k-form-buttons">
          <Button type="submit" label="Enregistrer" className="mt-2" />
          </div>)}
          
      </form>
      </div>
        
     );
}
 
export default FormFonction;
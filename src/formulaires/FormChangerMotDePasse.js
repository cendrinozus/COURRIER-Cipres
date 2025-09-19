import React, { useRef } from 'react';
import { useFormik } from 'formik';
import {useNavigate} from 'react-router-dom';
import { Password } from 'primereact/password';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { classNames } from 'primereact/utils';
import md5 from "md5";
import SendData from "../dal/SendData";
import { URL_PREFIX } from '../config/url-prefix';
import SendFormData from '../dal/SendFormData';


const FormChangerMotDePasse = ({currentuser}) => {
  const projet=URL_PREFIX;
  const toast = useRef(null);
  const navigate=useNavigate();
  const ancienMDP=JSON.parse(sessionStorage.getItem("user")).motDePasse;
  const valeurInitial={ ancienMotDePasse:"",nouveauMotDePasse: "",repeterMotDePasse: ""};

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.ancienMotDePasse) {
              errors.ancienMotDePasse = 'L\'ancien mot de passe est requis.';
          }else{
            if(md5(data.ancienMotDePasse).toUpperCase()!==ancienMDP)
              errors.ancienMotDePasse = 'L\'ancien mot de passe ne correspond pas.';
          }
          if(!data.nouveauMotDePasse) {
            errors.nouveauMotDePasse = 'Le nouveau mot de passe est requis.';
          }
          if(!data.repeterMotDePasse) {
            errors.repeterMotDePasse = 'Répéter le nouveau mot de passe !';
          }else{
            if(data.nouveauMotDePasse!==data.repeterMotDePasse)
              errors.repeterMotDePasse = 'Les nouveaux mots de passe ne correspondent pas.';
          }
          return errors;
      },
      onSubmit: (data) => {
        var formData = new FormData();
        let url=projet+'generic/modifier';

        formData.append("id", currentuser.id);
        formData.append("motDePasse", data.nouveauMotDePasse);
        formData.append("classe", "generic.Utilisateur");
        formData.append("lastUserId", currentuser.id);
        formData.append("id", currentuser.id);

       
          
          SendFormData(url,formData).then((r)=>{
            if(r.success){
              toast.current.show({severity:'success', summary: 'Success', detail:'Modification effectuée avec succès', life: 2000});
              sessionStorage.setItem("user", null);
              navigate('/');
            }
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
 
 


    return ( 
      <div> 
        <Toast ref={toast} />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Ancien mot de passe*</label>
            <Password  id="ancienMotDePasse" name="ancienMotDePasse" value={formik.values.ancienMotDePasse} 
              className={classNames({ 'p-invalid': isFormFieldValid('ancienMotDePasse') })} onChange={formik.handleChange} feedback={false} />
            {getFormErrorMessage('ancienMotDePasse')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Nouveau mot de passe*</label>
            <Password  id="nouveauMotDePasse" name="nouveauMotDePasse" value={formik.values.nouveauMotDePasse} 
              className={classNames({ 'p-invalid': isFormFieldValid('nouveauMotDePasse') })} onChange={formik.handleChange} feedback={false} />
            {getFormErrorMessage('nouveauMotDePasse')}
          </div>
          
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Répéter le nouveau mot de passe*</label>
            <Password  id="repeterMotDePasse" name="repeterMotDePasse" value={formik.values.repeterMotDePasse} 
              className={classNames({ 'p-invalid': isFormFieldValid('repeterMotDePasse') })} onChange={formik.handleChange} feedback={false} />
            {getFormErrorMessage('repeterMotDePasse')}
          </div>
          
          <div className="k-form-buttons">
            <Button type="submit" label="Modifier" className="mt-2" />
          </div>
          
      </form>
      </div>
        
     );
}
 
export default FormChangerMotDePasse;
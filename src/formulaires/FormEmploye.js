import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { RadioButton } from 'primereact/radiobutton';
import { Button } from 'primereact/button';
import { classNames } from 'primereact/utils';
import SendFormData from "../dal/SendFormData";
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';


const FormEmploye = ({id,currentuser,modeFormulaire,typeform}) => {
    
    const toast = useRef(null);
    const urlForm=URL_PREFIX+'generic/lister?classe=generic.Utilisateur&id='+id.toString();
    const urlFonction=URL_PREFIX+'generic/lister?classe=generic.Fonction';
    const [fonctionData, setFonctionData] = useState([]);
    const civiliteData = [{label: "Monsieur",valeur: "M."},{ label: "Madame",valeur: "Mme"},{ label: "Mademoiselle",valeur: "Mle"}];
    
    const valeurInitial={id:id, nom: " ",prenoms: " ",appellation:" ",telephone: " ",sexe:"M",civilite:{label: "Monsieur",valeur: "M."},fonction:null};
    
    
   

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.nom) {
              errors.nom = 'Le nom est requis.';
          }
          /* if(!data.prenoms) {
            errors.prenoms = 'Le prenom est requis.';
          } */
          if(!data.fonction) {
            errors.fonction = 'La fonction est requise.';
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
        
        formData.append("nom", data.nom);
        formData.append("prenoms", data.prenoms);
        formData.append("appellation", data.appellation);
        formData.append("telephone", data.telephone);
        formData.append("sexe", data.sexe);
        formData.append("civilite", data.civilite.valeur);
        if(data.fonction)
          formData.append("fonction_id", data.fonction.id);
        formData.append("lastUserId", currentuser.id);
        formData.append("classe",'generic.Utilisateur');

        
         
          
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

    GetDataOnce(urlFonction).then((rS)=>{//recupération des salles
      
      setFonctionData(rS.data);
      if(id!==-1){//en cas de modification ou de visualisation, on recupere l'utilisateur
        GetDataOnce(urlForm).then((rM)=>{
          formik.setValues(rM.data[0]);//assignation au formulaire
          //assignation de la civilite  au dropdown
          formik.setFieldValue('civilite',civiliteData.find((c)=>(c.valeur===rM.data[0].civilite)) );
          
          //assignation de la salle  au dropdown
          formik.setFieldValue('fonction',rS.data.find((fonction)=>(fonction.id===rM.data[0].fonction_id)) );// on filtre le profil et on récupère celui qui conrrestion à profil_id de groupe
          
        });
      }  
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[urlFonction,urlForm,id]);

  const onAlertRadioSexeChange = (e) => {
    formik.setFieldValue('sexe',e.value);
  }


    

    return ( 
      <div> 
        <Toast ref={toast} />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Nom *</label>
            <InputText id="nom" name="nom" value={formik.values.nom} onChange={formik.handleChange} 
              className={classNames({ 'p-invalid': isFormFieldValid('nom') })} />
            {getFormErrorMessage('nom')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Prenoms </label>
            <InputText id="prenoms" name="prenoms" value={formik.values.prenoms} onChange={formik.handleChange} 
              className={classNames({ 'p-invalid': isFormFieldValid('prenoms') })} />
            {getFormErrorMessage('prenoms')}
          </div>

          
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Fonction </label>
            <Dropdown id='fonction' name='fonction' value={formik.values.fonction} options={fonctionData} 
              onChange={(e)=>( formik.setFieldValue('fonction',e.value))} optionLabel="libelle" filter showClear filterBy="libelle" 
              placeholder="Selectionner une fonction"/>
            {getFormErrorMessage('fonction')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Appellation </label>
            <InputText id="appellation" name="appellation" value={formik.values.appellation} onChange={formik.handleChange} 
              className={classNames({ 'p-invalid': isFormFieldValid('appellation') })} />
            {getFormErrorMessage('appellation')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Téléphone </label>
            <InputText id="telephone" name="telephone" value={formik.values.telephone} onChange={formik.handleChange} 
              className={classNames({ 'p-invalid': isFormFieldValid('telephone') })} />
            {getFormErrorMessage('telephone')}
          </div>

          <div className="field" style={{width:'100%'}}>
            <label className='LabelDeTitre' style={{width:'10%',float:'left'}}>Sexe</label>
            <div className="field-radiobutton" style={{width:'20%',float:'left'}} >
                <RadioButton inputId="alert1" name="sexe" value="M" onChange={onAlertRadioSexeChange}
                  checked={formik.values.sexe === 'M'} />
                <label htmlFor="alert1">Masculin</label>
            </div>
            <div className="field-radiobutton" style={{width:'20%',float:'left'}} >
                <RadioButton inputId="alert2" name="sexe" value="F" onChange={onAlertRadioSexeChange} 
                  checked={formik.values.sexe === 'F'} />
                <label htmlFor="alert2">Féminin</label>
            </div>
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Civilité *</label>
            <Dropdown id='civilite' name='civilite' value={formik.values.civilite} options={civiliteData} autoFocus 
              onChange={(e)=>( formik.setFieldValue('civilite',e.value))} optionLabel="label" placeholder="Choisir la civilité"/>
            {getFormErrorMessage('civilite')}
          </div>

         
          
          {modeFormulaire==='V'?'':(<div className="k-form-buttons">
          <Button type="submit" label="Enregistrer" className="mt-2" />
          </div>)}
          
        </form>
      </div>
        
     );
}
 
export default FormEmploye;
import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { RadioButton } from 'primereact/radiobutton';
import { Button } from 'primereact/button';
import { classNames } from 'primereact/utils';
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';
import SendFormData from '../dal/SendFormData';


const FormUtilisateur = ({id,currentuser,modeFormulaire,typeform}) => {
    
    const toast = useRef(null);
    const projet=URL_PREFIX;
    const urlUser=projet+'generic/lister?classe=generic.'+typeform+'&id='+id.toString();
    const urlSalle=projet+'generic/lister?classe=gec.PosteEnregistrement';
    const [salleData, setSalleData] = useState([]);
    const civiliteData = [{label: "Monsieur",valeur: "M."},{ label: "Madame",valeur: "Mme"},{ label: "Mademoiselle",valeur: "Mle"}];
    
    const valeurInitial={ nom: "",prenoms: "",login:"",email: "",sexe:"M",civilite:{label: "Monsieur",valeur: "M."},lang:{label: "FRA",valeur: "FRA"},suspendu:0,estAgent:1,salle:null};
    
    
   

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
          if(!data.login) {
            errors.login = 'Le login est requis.';
          }
          if(!data.email) {
            errors.email = 'L\'email est requis.';
          }
          
          return errors;
      },
      onSubmit: (data) => {

          
          var formData = new FormData();
            let url=URL_PREFIX+'generic/ajouter';
            formData.append("classe",'generic.'+typeform);  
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
    
            if(data.civilite)
              formData.set("civilite", data.civilite.valeur);
            if(data.salle)
              formData.set("posteEnregistrement_id", data.salle.id);
      
            formData.delete('salle');
            
     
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

    GetDataOnce(urlSalle).then((rS)=>{//recupération des salles
      
      setSalleData(rS.data);
      if(id!==-1){//en cas de modification ou de visualisation, on recupere l'utilisateur
        GetDataOnce(urlUser).then((rM)=>{
          formik.setValues(rM.data[0]);//assignation au formulaire
          //assignation de la civilite  au dropdown
          formik.setFieldValue('civilite',civiliteData.find((c)=>(c.valeur===rM.data[0].civilite)) );
          
          //assignation de la salle  au dropdown
          formik.setFieldValue('salle',rS.data.find((salle)=>(salle.id===rM.data[0].posteEnregistrement_id)) );// on filtre le profil et on récupère celui qui conrrestion à profil_id de groupe
          
        });
      }  
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[urlSalle,urlUser,id]);

  const onAlertRadioSexeChange = (e) => {
    formik.setFieldValue('sexe',e.value);
  }

  const onAlertRadiosuspenduChange = (e) => {
    formik.setFieldValue('suspendu',e.value);
  }

  const onAlertRadioestAgentChange = (e) => {
    formik.setFieldValue('estAgent',e.value);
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
            <label className='LabelDeTitre' style={{width:'100%'}}> Login *</label>
            <InputText id="login" name="login" value={formik.values.login} onChange={formik.handleChange} 
              className={classNames({ 'p-invalid': isFormFieldValid('login') })} />
            {getFormErrorMessage('login')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Email *</label>
            <InputText id="email" name="email" value={formik.values.email} onChange={formik.handleChange} 
              className={classNames({ 'p-invalid': isFormFieldValid('email') })} />
            {getFormErrorMessage('email')}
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

          <div className="field" style={{width:'100%'}}>
            <label className='LabelDeTitre' style={{width:'30%',float:'left'}}>Suspendu</label>
            <div className="field-radiobutton" style={{width:'20%',float:'left'}} >
                <RadioButton inputId="alert3" name="suspendu" value="true" onChange={onAlertRadiosuspenduChange}
                  checked={formik.values.suspendu === 1} />
                <label htmlFor="alert1">Oui</label>
            </div>
            <div className="field-radiobutton" style={{width:'20%',float:'left'}} >
                <RadioButton inputId="alert4" name="suspendu" value="false" onChange={onAlertRadiosuspenduChange} 
                  checked={formik.values.suspendu === 0} />
                <label htmlFor="alert2">Non</label>
            </div>
          </div>

          <div className="field" style={{width:'100%',float:'left'}}>
            <label className='LabelDeTitre' style={{width:'30%',float:'left'}}>Est agent</label>
            <div className="field-radiobutton" style={{width:'20%',float:'left'}} >
                <RadioButton inputId="alert5" name="estAgent" value="true" onChange={onAlertRadioestAgentChange}
                  checked={formik.values.estAgent === 1} />
                <label htmlFor="alert1">Oui</label>
            </div>
            <div className="field-radiobutton" style={{width:'20%',float:'left'}} >
                <RadioButton inputId="alert6" name="estAgent" value="false" onChange={onAlertRadioestAgentChange} 
                  checked={formik.values.estAgent === 0} />
                <label htmlFor="alert2">Non</label>
            </div>
          </div>


          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Poste Enregistrement </label>
            <Dropdown id='salle' name='salle' value={formik.values.salle} options={salleData} 
              onChange={(e)=>( formik.setFieldValue('salle',e.value))} optionLabel="libelle" filter showClear filterBy="libelle" 
              placeholder="Selectionner un poste"/>
            {getFormErrorMessage('salle')}
          </div>

          

          
          
          {modeFormulaire==='V'?'':(<div className="k-form-buttons">
          <Button type="submit" label="Enregistrer" className="mt-2" />
          </div>)}
          
        </form>
      </div>
        
     );
}
 
export default FormUtilisateur;
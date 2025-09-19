import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { classNames } from 'primereact/utils';
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';
import SendFormData from '../dal/SendFormData';


const FormArmoire = ({id,currentuser,modeFormulaire,typeform}) => {
  const projet=URL_PREFIX;
  const toast = useRef(null);
  const valeurInitial={ code: "",nombrePalettes: 4, description: " ",
  capaciteCasier :0,nombreCasiersParPalette:1,salle:null };
  const UrlMeuble=projet+'generic/lister?classe=ged.'+typeform+'&id='+id.toString();
  const UrlSalle=projet+'generic/lister?classe=gec.PosteEnregistrement';
  const [salleData, setSalleData] = useState([]);

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if(!data.code) {
            errors.code = 'Le code est requis.';
          }
          if(!data.nombrePalettes) {
            errors.nombrePalettes = 'Le nombre de palette est requis.';
          }
          if(!data.capaciteCasier) {
            errors.capaciteCasier = 'La capacité du Casier est requis.';
          }
          if(!data.nombreCasiersParPalette) {
            errors.nombreCasiersParPalette = 'Le nombre de casier par étagère est requis.';
          }
          if(!data.salle) {
            errors.salle = 'La salle est requise.';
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
    GetDataOnce(UrlSalle).then((rS)=>{//recupération des salles
      
      setSalleData(rS.data);
      if(id!==-1){//en cas de modification ou de visualisation, on recupere le meuble
        GetDataOnce(UrlMeuble).then((rM)=>{
          formik.setValues(rM.data[0]);//assignation au formulaire
          //assignation de la salle et type au dropdown
          formik.setFieldValue('salle',rS.data.find((salle)=>(salle.id===rM.data[0].posteEnregistrement_id)) );// on filtre le profil et on récupère celui qui conrrestion à profil_id de groupe
         
        });
      }  
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[UrlMeuble,UrlSalle,id]);

 
 


    return ( 
      <div> 
        <Toast ref={toast} />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
         
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Code *</label>
            <InputText id="code" name="code" value={formik.values.code} onChange={formik.handleChange} 
              className={classNames({ 'p-invalid': isFormFieldValid('code') })} />
            {getFormErrorMessage('code')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Nombre de palettes *</label>
            <InputNumber name="nombrePalettes" inputId="horizontal" value={formik.values.nombrePalettes} 
              onValueChange={(e)=>( formik.setFieldValue('nombrePalettes',e.value))} 
              className={classNames({ 'p-invalid': isFormFieldValid('nombrePalettes') })}
              showButtons buttonLayout="horizontal" decrementButtonClassName="p-button-danger" incrementButtonClassName="p-button-success" 
              incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" style={{width:'140px'}}/>
            {getFormErrorMessage('nombrePalettes')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Capacité Casier : Nombre maximum de conteneurs *</label>
            <InputNumber name="capaciteCasier" inputId="horizontal" value={formik.values.capaciteCasier} 
              onValueChange={(e)=>( formik.setFieldValue('capaciteCasier',e.value))} 
              className={classNames({ 'p-invalid': isFormFieldValid('capaciteCasier') })}
              showButtons buttonLayout="horizontal" decrementButtonClassName="p-button-danger" incrementButtonClassName="p-button-success" 
              incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" style={{width:'140px'}}/>
            {getFormErrorMessage('capaciteCasier')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Nombre de casier par étagère *</label>
            <InputNumber name="nombreCasiersParPalette" inputId="horizontal" value={formik.values.nombreCasiersParPalette} 
              onValueChange={(e)=>( formik.setFieldValue('nombreCasiersParPalette',e.value))} 
              className={classNames({ 'p-invalid': isFormFieldValid('nombreCasiersParPalette') })}
              showButtons buttonLayout="horizontal" decrementButtonClassName="p-button-danger" incrementButtonClassName="p-button-success" 
              incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" style={{width:'140px'}}/>
            {getFormErrorMessage('nombreCasiersParPalette')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Bureau ou Poste *</label>
            <Dropdown id='salle' name='salle' value={formik.values.salle} options={salleData} 
              onChange={(e)=>( formik.setFieldValue('salle',e.value))} optionLabel="libelle" filter showClear filterBy="libelle" 
              placeholder="Selectionner un poste"/>
            {getFormErrorMessage('salle')}
          </div>
          <div className="field">
            Description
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
 
export default FormArmoire;
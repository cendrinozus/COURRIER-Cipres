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


const FormMeuble = ({id,currentuser,modeFormulaire,typeform}) => {
  const projet=URL_PREFIX;
  const toast = useRef(null);
  const valeurInitial={ code: "",type: {valeur:'Armoire'},nombreEtageres: 4, description: " ",
    capaciteCompartiment :0,nombreCompartimentsParEtagere:1,salle:null };
  const typeData=[{valeur:'Armoire'},{valeur:'Epi'}]
  const UrlMeuble=projet+'generic/lister?classe=ged.'+typeform+'&id='+id.toString();
  const UrlSalle=projet+'generic/lister?classe=ged.Salle';
  const [salleData, setSalleData] = useState([]);

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.type) {
              errors.type = 'Le type est requis.';
          }
          if(!data.code) {
            errors.code = 'Le code est requis.';
          }
          if(!data.nombreEtageres) {
            errors.nombreEtageres = 'Le nombre de palette est requis.';
          }
          if(!data.capaciteCompartiment) {
            errors.capaciteCompartiment = 'La capacité du compartiment est requis.';
          }
          if(!data.nombreCompartimentsParEtagere) {
            errors.nombreCompartimentsParEtagere = 'Le nombre de compartiment par étagère est requis.';
          }
          if(!data.salle) {
            errors.salle = 'La salle est requise.';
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
    
            if(data.type)
              formData.set("type", data.type.valeur);
            if(data.salle)
              formData.set("salle_id", data.salle.id);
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
          formik.setFieldValue('salle',rS.data.find((salle)=>(salle.id===rM.data[0].salle_id)) );// on filtre le profil et on récupère celui qui conrrestion à profil_id de groupe
          formik.setFieldValue('type',{valeur:rM.data[0].type})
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
            <label className='LabelDeTitre' style={{width:'100%'}}> Type *</label>
            <Dropdown id='type' name='type' value={formik.values.type} options={typeData} autoFocus 
              onChange={(e)=>( formik.setFieldValue('type',e.value))} optionLabel="valeur" placeholder="Selectionner un type"/>
            {getFormErrorMessage('type')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Code *</label>
            <InputText id="code" name="code" value={formik.values.code} onChange={formik.handleChange} 
              className={classNames({ 'p-invalid': isFormFieldValid('code') })} />
            {getFormErrorMessage('code')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Nombre de palettes *</label>
            <InputNumber name="nombreEtageres" inputId="horizontal" value={formik.values.nombreEtageres} 
              onValueChange={(e)=>( formik.setFieldValue('nombreEtageres',e.value))} 
              className={classNames({ 'p-invalid': isFormFieldValid('nombreEtageres') })}
              showButtons buttonLayout="horizontal" decrementButtonClassName="p-button-danger" incrementButtonClassName="p-button-success" 
              incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" style={{width:'140px'}}/>
            {getFormErrorMessage('nombreEtageres')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Capacité compartiment : Nombre maximum de conteneurs *</label>
            <InputNumber name="capaciteCompartiment" inputId="horizontal" value={formik.values.capaciteCompartiment} 
              onValueChange={(e)=>( formik.setFieldValue('capaciteCompartiment',e.value))} 
              className={classNames({ 'p-invalid': isFormFieldValid('capaciteCompartiment') })}
              showButtons buttonLayout="horizontal" decrementButtonClassName="p-button-danger" incrementButtonClassName="p-button-success" 
              incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" style={{width:'140px'}}/>
            {getFormErrorMessage('capaciteCompartiment')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Nombre de compartiments par étagère *</label>
            <InputNumber name="nombreCompartimentsParEtagere" inputId="horizontal" value={formik.values.nombreCompartimentsParEtagere} 
              onValueChange={(e)=>( formik.setFieldValue('nombreCompartimentsParEtagere',e.value))} 
              className={classNames({ 'p-invalid': isFormFieldValid('nombreCompartimentsParEtagere') })}
              showButtons buttonLayout="horizontal" decrementButtonClassName="p-button-danger" incrementButtonClassName="p-button-success" 
              incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" style={{width:'140px'}}/>
            {getFormErrorMessage('nombreCompartimentsParEtagere')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Salle*</label>
            <Dropdown id='salle' name='salle' value={formik.values.salle} options={salleData} 
              onChange={(e)=>( formik.setFieldValue('salle',e.value))} optionLabel="nom" filter showClear filterBy="nom" 
              placeholder="Selectionner une salle"/>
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
 
export default FormMeuble;
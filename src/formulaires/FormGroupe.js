import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { classNames } from 'primereact/utils';
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';
import SendFormData from '../dal/SendFormData';


const FormGroupe = ({id,currentuser,modeFormulaire,typeform}) => {
  const projet=URL_PREFIX;
  const toast = useRef(null);
  const valeurInitial={ nom: "",description: " ",profil:null};
  const UrlGroupe=projet+'generic/lister?classe=generic.'+typeform+'&id='+id.toString();
  const UrlProfil=projet+'generic/lister?classe=generic.Profil';
  const [profilData, setProfilData] = useState([]);

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.nom) {
              errors.nom = 'Le nom est requis.';
          }
          if(!data.profil) {
            errors.profil = 'Le profil est requis.';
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
    GetDataOnce(UrlProfil).then((rP)=>{//recupération des prolifl
      setProfilData(rP.data);
      if(id!==-1){//en cas de modification ou de visualisation, on recupere le groupe
        GetDataOnce(UrlGroupe).then((rG)=>{
          formik.setValues(rG.data[0]);//assignation au formulaire
          //assignation du profil au dropdown
          formik.setFieldValue('profil',rP.data.find((profil)=>(profil.id===rG.data[0].profil_id)) );// on filtre le profil et on récupère celui qui conrrestion à profil_id de groupe
        });
      }  
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[UrlGroupe,id]);

 
  
  const onProfilChange = (e) => {
    formik.setFieldValue('profil',e.value);
    
  }

 


    return ( 
      <div> 
        <Toast ref={toast} />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          <div className="field">
              <span className="p-float-label">
                  <InputText id="nom" name="nom" value={formik.values.nom} onChange={formik.handleChange} autoFocus 
                  className={classNames({ 'p-invalid': isFormFieldValid('nom') })} />
                  <label htmlFor="nom" className={classNames({ 'p-error': isFormFieldValid('nom') })}>Nom*</label>
              </span>
              {getFormErrorMessage('nom')}
          </div>
          <div className="field">
            Profil*
            <span className="p-float-label">
              <Dropdown id='profil' name='profil' value={formik.values.profil} options={profilData} 
              onChange={onProfilChange} optionLabel="nom" filter showClear filterBy="nom" 
              placeholder="Selectionner un profil"/>
            </span>
            {getFormErrorMessage('profil')}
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
 
export default FormGroupe;
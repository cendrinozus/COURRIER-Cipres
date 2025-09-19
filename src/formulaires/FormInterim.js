import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { InputText } from 'primereact/inputtext';
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { classNames } from 'primereact/utils';
import SendFormData from "../dal/SendFormData";
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';
import { confirmDialogData, ToMysqlDate, TransformDate } from '../config/mainFunctions';


const FormInterim = ({id,currentuser,modeFormulaire,typeform}) => {
   
  const toast = useRef(null);
  const toastCF = useRef(null);
  const valeurInitial={id:-1, reference:"",debut: new Date(),fin: new Date(),personneInterim:null,cloture: 0};
  const UrlForm=URL_PREFIX+'generic/lister?classe=generic.'+typeform+'&id='+id.toString();
  const UrlUtilisateur=URL_PREFIX+'generic/lister?vue=vue_generic_utilisateur&estAgent=1&suspendu=0';
  const [utilisateurData, setutilisateurData] = useState([]);

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.reference) {
              errors.reference = "La référence est requise.";
          }
          if (!data.debut) {
              errors.debut = 'La date début est requise.';
          }
          if(!data.fin) {
            errors.fin = 'La date de fin est requise.';
          }
          if(data.debut.toLocaleDateString()===data.fin.toLocaleDateString()) {
            errors.fin = 'Attention! Choisir une date valide.';
          }

          return errors;
      },
      onSubmit: (data) => {

        confirmDialogData(toastCF,"Voulez-vous confirmer que '"+data.personneInterim.nomprenoms+
          "' est l'intérimaire ? Cette action est irréversible!",toggleDialog,"Interim",data);
        
        
      }
  });
  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };
 
 
  useEffect (()=>{
    GetDataOnce(UrlUtilisateur).then((rP)=>{//recupération des prolifl
      setutilisateurData(rP.data);
      if(id!==-1){//en cas de modification ou de visualisation, on recupere le sous rubrique
        GetDataOnce(UrlForm).then((rS)=>{
          formik.setValues(rS.data[0]);//assignation au formulaire
          //assignation du profil au dropdown
          formik.setFieldValue('debut',new Date(TransformDate(rS.data[0].debut)));
          formik.setFieldValue('fin',new Date(TransformDate(rS.data[0].fin)));
          formik.setFieldValue('personneInterim',rP.data.find((user)=>(user.id===rS.data[0].personneInterim)) );
        });
      }  
    });

  // eslint-disable-next-line
  },[UrlForm,UrlUtilisateur,id]);


  const toggleDialog = (choix,typeConfirme,data) => {
     if(choix==='oui')
     {
       switch(typeConfirme)
       {
         case "Interim":
           var formData = new FormData();
           let url=URL_PREFIX+'geb/ajouterInterim';
            
            if(modeFormulaire==="U"){ //en cas de modification
              url=URL_PREFIX+'generic/modifier';
              formData.append("id", data.id);
            } 
          
            
            formData.append("reference", data.reference);
            formData.append("debut",  ToMysqlDate(data.debut)); 
            formData.append("fin",  ToMysqlDate(data.fin));
            formData.append("cloture",  data.cloture);
            formData.append("personneInterim",  data.personneInterim.id);
            formData.append("classe","generic."+typeform);  
              
              
            SendFormData(url,formData).then((r)=>{
               if(r.success){
                  toast.current.show({severity:'success', summary: 'Success', detail:'Enregistrement effectué avec succès', life: 2000});
                  formik.resetForm(); 
                }
                else
                  if(r.message)
                    toast.current.show({severity:'error', summary: 'Echec', detail:r.message, life: 5000});
                  else
                    toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
              })
           break;
            
         default:
           break;
       }
     }
     toastCF.current.clear();
   };
 


    return ( 
      <div> 
        <Toast ref={toast} />
         <Toast ref={toastCF} position="top-center" />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Personnel *</label>
            <Dropdown id='personneInterim' name='personneInterim' value={formik.values.personneInterim} options={utilisateurData} 
              onChange={(e)=>( formik.setFieldValue('personneInterim',e.value))} optionLabel="nomprenoms" filter showClear filterBy="nomprenoms" 
              placeholder="Selectionner une entite" disabled={modeFormulaire==="U"} />
            {getFormErrorMessage('personneInterim')}
          </div>
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Référence *</label>
            <InputText id="reference" name="reference" value={formik.values.reference} onChange={formik.handleChange} autoFocus 
            className={classNames({ 'p-invalid': isFormFieldValid('reference') })} />
            {getFormErrorMessage('reference')}
          </div>
          
          <div className="field" style={{width:'100%'}}>
            <div   style={{width:'100%', float:"left", marginBottom:"5px"}}>
              <label className='LabelDeTitre'>Date Début </label>
              <Calendar className='calendar' id="debut"  value={formik.values.debut}
                onChange={(e)=>(formik.setFieldValue("debut",e.value))} dateFormat="dd/mm/yy" showIcon showButtonBar/>
                  {getFormErrorMessage('debut')}
            </div>

            <div   style={{width:'100%', float:"left", marginBottom:"5px"}}>
              <label className='LabelDeTitre'>Date Fin </label>
              <Calendar className='calendar' id="fin"  value={formik.values.fin}
                onChange={(e)=>(formik.setFieldValue("fin",e.value))} dateFormat="dd/mm/yy" showIcon showButtonBar/>
                {getFormErrorMessage('fin')}
            </div>
            
          </div>
          
          {modeFormulaire==='V'?'':(<div className="k-form-buttons">
          <Button type="submit" label="Enregistrer" className="mt-2" />
          </div>)}
          
      </form>
      </div>
        
     );
}
 
export default FormInterim;
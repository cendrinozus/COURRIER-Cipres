import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { InputText } from 'primereact/inputtext';
import { RadioButton } from 'primereact/radiobutton';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { classNames } from 'primereact/utils';
import SendFormData from "../dal/SendFormData";
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';


const FormPoste = ({id,currentuser,modeFormulaire,typeform}) => {
   
  const toast = useRef(null);
  const valeurInitial={id:-1, code:"",libelle: "",sousRubrique:null,estAmortProvision:0,compteAssocie:null};
  const UrlduCompte=URL_PREFIX+'generic/lister?classe=gef.'+typeform+'&id='+id.toString();
  const UrlComptes=URL_PREFIX+'generic/lister?classe=gef.Compte';
  const UrlSousRubrique=URL_PREFIX+'generic/lister?classe=gef.SousRubrique';
  const [compteData, setCompteData] = useState([]);
  const [sousRubriqueData, setsousRubriqueData] = useState([]);

  

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
        if (!data.code) {
          errors.code = 'Le code est requis.';
        }
        if(!data.libelle) {
          errors.libelle = 'Le libellé est requis.';
        }
        /* if (!data.sousRubrique) {
            errors.sousRubrique = 'La Sous Rubrique est requise.';
        } */
          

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
        if(data.sousRubrique) 
          formData.append("sousRubrique_id",  data.sousRubrique.id);
        else
          formData.append("sousRubrique_id", "");
        formData.append("estAmortProvision",  data.estAmortProvision);
        if(data.compteAssocie)
          formData.append("compteAssocie_id",  data.compteAssocie.id);
        else
          formData.append("compteAssocie_id",  "");
        formData.append("classe","gef."+typeform); 
        formData.append("lastUserId",currentuser.id);  
          
          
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
    GetDataOnce(UrlSousRubrique).then((rS)=>{//recupération des prolifl
      setsousRubriqueData(rS.data);

      GetDataOnce(UrlComptes).then((rC)=>{
        setCompteData(rC.data);
        if(id!==-1){//en cas de modification ou de visualisation, on recupere le sous rubrique
          GetDataOnce(UrlduCompte).then((rD)=>{
            formik.setValues(rD.data[0]);//assignation au formulaire
            //assignation du profil au dropdown
            formik.setFieldValue('sousRubrique',rS.data.find((srubrique)=>(srubrique.id===rD.data[0].sousRubrique_id)) );
            formik.setFieldValue('compteAssocie',rC.data.find((cmpt)=>(cmpt.id===rD.data[0].compteAssocie_id)) );
          });
        } 
      })
       
    });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[UrlSousRubrique,UrlduCompte,id]);

  const onAlertRadioestAmortProvisionChange = (e) => {
    formik.setFieldValue('estAmortProvision',e.value);
  }
 


    return ( 
      <div> 
        <Toast ref={toast} />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          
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

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Sous Rubrique </label>
            <Dropdown id='sousRubrique' name='sousRubrique' value={formik.values.sousRubrique} options={sousRubriqueData} 
              onChange={(e)=>( formik.setFieldValue('sousRubrique',e.value))} optionLabel="libelle" filter showClear filterBy="libelle" 
              placeholder="Selectionner une sous Rubrique"/>
            {getFormErrorMessage('sousRubrique')}
          </div>

          <div className="field" style={{width:'100%'}}>
            <label className='LabelDeTitre' style={{width:'30%',float:'left'}}>Amort/Prov</label>
            <div className="field-radiobutton" style={{width:'20%',float:'left'}} >
                <RadioButton inputId="alert1" name="estAmortProvision" value="true" onChange={onAlertRadioestAmortProvisionChange}
                  checked={formik.values.estAmortProvision === 1} />
                <label htmlFor="alert1">Oui</label>
            </div>
            <div className="field-radiobutton" style={{width:'20%',float:'left'}} >
                <RadioButton inputId="alert2" name="estAmortProvision" value="false" onChange={onAlertRadioestAmortProvisionChange} 
                  checked={formik.values.estAmortProvision === 0} />
                <label htmlFor="alert2">Non</label>
            </div>
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Compte Associé </label>
            <Dropdown id='compteAssocie' name='compteAssocie' value={formik.values.compteAssocie} options={compteData} 
              onChange={(e)=>( formik.setFieldValue('compteAssocie',e.value))} optionLabel="libelle" filter showClear filterBy="libelle" 
              placeholder="Selectionner un compte associé"/>
            {getFormErrorMessage('compteAssocie')}
          </div>
          
          
          {modeFormulaire==='V'?'':(<div className="k-form-buttons">
          <Button type="submit" label="Enregistrer" className="mt-2" />
          </div>)}
          
      </form>
      </div>
        
     );
}
 
export default FormPoste;
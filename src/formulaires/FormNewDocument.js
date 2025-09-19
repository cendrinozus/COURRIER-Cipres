import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dropdown } from 'primereact/dropdown';
import { RadioButton } from 'primereact/radiobutton';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import DatePicker, { registerLocale } from "react-datepicker";
import { FileUpload } from 'primereact/fileupload';
import { Tag } from 'primereact/tag';
import fr from 'date-fns/locale/fr';
import "react-datepicker/dist/react-datepicker.css";
import { classNames } from 'primereact/utils';
import GetDataOnce from '../dal/GetDataOnce';
import SendFormData from '../dal/SendFormData';
import { URL_PREFIX } from '../config/url-prefix';
import GenericWindow from '../dialogs/GenericWindow';
registerLocale('fr', fr)



const FormNewDocument = ({currentuser,typedoc}) => {
  const projet=URL_PREFIX;
  const toast = useRef(null);
  const id=typedoc.id;
  const[concerne_id,setConcerne_id]=useState(-1);
  const [visibleGenericWindow,setVisibleGenericWindow]=useState(false);
  const valeurInitial={archive:null,alerterUtilisateursDocument:"false",motsCles:"",
  titre: "",conteneur:null,concerne:null,fichiers:null,dateDuDocument:new Date()};
  const UrlConteneur=projet+'generic/lister?classe=ged.Conteneur&vue=vue_ged_conteneur&typeDocument_id='+id;
 /*  const UrlConcerne=projet+'generic/lister?vue=vue_generic_concerne_document'; */
  const [conteneurData, setConteneurData] = useState([]);
  const [concerneData, setConcerneData] = useState([]);
  const chooseOptions = {label: 'Importer', icon: 'pi pi-fw pi-plus',style:{height: '30px',fontSize:'15px'}};
  const cancelOptions = {label: 'Annuler', icon: 'pi pi-times', className: 'p-button-danger',style:{height: '30px',fontSize:'15px'}};
  const uploadOptions = {style:{display: 'none'}};
  const [fileState]=useState({files: []});
  const proprietaireDocument=RemoveS(typedoc.nom.toLowerCase());
 

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.conteneur) {
              errors.conteneur = 'Le conteneur est requis.';
          }
          if (typedoc.gestionConcerneDocument===1&&!data.concerne) {
            errors.concerne = 'Le '+proprietaireDocument+' est requis.';
          } 
          if (!data.titre) {
              errors.titre = 'Le titre est requis.';
          }
          if(fileState.files.length===0) {
            errors.fichiers = 'Vous devez choisir un fichier.';
          }
          
          return errors;
      },
      onSubmit: (data) => {
        
        var formData = new FormData();
        let url=projet+'ged/enregistrerDocuments?utilisateurId='+currentuser.id;
        /* for (let i = 0; i < data.fichiers.length; i++) {
          formData.append("fichiers[]", data.fichiers[i]);
        } */

        for (let i = 0; i < fileState.files.length; i++) {
          formData.append("fichiers[]", fileState.files[i]);
        }
       
        formData.append("conteneur_id", data.conteneur.id);
        if (typedoc.gestionConcerneDocument===1) {
          formData.append("concerneDocument_id", data.concerne.id);
        } 
        formData.append("titre", data.titre);
        formData.append("motsCles", data.motsCles);
        formData.append("dateDuDocument", data.dateDuDocument.toLocaleDateString());
        formData.append("alerterUtilisateursDocument", data.alerterUtilisateursDocument);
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
    GetDataOnce(UrlConteneur).then((rP)=>{setConteneurData(rP.data);});
    /* if(concerne_id===-1||!visibleGenericWindow)//si on ferme la fenetre d'ajout ou de mofification, ou bien si un id a changer on recharge les donnees
    {
      GetDataOnce(UrlConcerne).then((rC)=>{setConcerneData(rC.data);});
    } */
  },[UrlConteneur,concerne_id,visibleGenericWindow]);

 
  const onConteneurChange = (e) => {
    formik.setFieldValue('conteneur',e.value);  
  }
  const onConcerneChange = (e) => {
    formik.setFieldValue('concerne',e.value);  
  }
 
  const onAlertRadioChange = (e) => {
    formik.setFieldValue('alerterUtilisateursDocument',e.value);
  }

  const changeDate = (e) => {
    formik.setFieldValue("dateDuDocument",e)
  };
 
  const onTemplateSelect = (e) => {
    for (let i = 0; i < e.files.length; i++) {
      fileState.files.push(e.files[i]);
    }
    
  }


  const onTemplateRemove = (file, callback) => {
    if(fileState.files.includes(file))
    {
      let filteredFile = fileState.files.filter(function(value){return value !==file;});
      fileState.files=filteredFile;
      callback();
    } 
  }


  const onTemplateClear = () => {
    fileState.files.length=0;
  }


  const itemTemplate = (file, props) => {
    return (
      <div className="flex align-items-center flex-wrap" >
          <div className="flex align-items-center" style={{width: '75%'}} >
              
              <span className="flex flex-column text-left ml-2">
                  {file.name}
                  <small>{new Date().toLocaleDateString()}</small>
              </span>
          </div>
          <Tag value={props.formatSize} severity="warning" className="px-1 py-1" />
          <Button type="button" icon="pi pi-times" className="p-button-outlined p-button-rounded p-button-danger ml-auto" onClick={() => onTemplateRemove(file, props.onRemove)} />
      </div>
    )
  }

  const emptyTemplate = () => {
    return (
        <div className="flex align-items-center flex-column"  style={{height: '180px'}}>
            <i className="pi pi-image mt-1 p-1" style={{'fontSize': '5em', borderRadius: '50%', backgroundColor: 'var(--surface-b)', color: 'var(--surface-d)'}}></i>
            <span style={{'fontSize': '1.2em', color: 'var(--text-color-secondary)'}} className="my-1">Déplacer les fichiers à importer ici.</span>
        </div>
    )
  }

  function RemoveS(valeur){
    if(valeur.charAt(valeur.length - 1)==='s'){
      return valeur.slice(0, -1);
    }
    return valeur;
  }

  const handleOnhideGenericWindow=()=>{
    setVisibleGenericWindow(false);
    setConcerne_id(-1);
  }
  const handleClickNouveauConcerne=()=>{
    setVisibleGenericWindow(true);
    setConcerne_id(-1);
  }


    return ( 
      <div> 
        <Toast ref={toast} />
        {visibleGenericWindow&&<GenericWindow  header={"Nouveau(elle)"+proprietaireDocument} visibilite={visibleGenericWindow}  id={concerne_id} modeFormulaire={"N"}
        handleOnhide={handleOnhideGenericWindow} typeform={"ConcerneDocument"}  
        currentuser={currentuser} styleWindow={{ width: '550px'}}/>}
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          <div className="Document-infos-left">
            {typedoc.gestionConcerneDocument===1&& 
              <div className="field">
                <label className='LabelDeTitre'>Choisir le propriétaire du document * </label>
                <span className="p-float-label">
                  <Dropdown id='concerne' name='concerne' value={formik.values.concerne} options={concerneData} 
                  onChange={onConcerneChange} optionLabel="nomPrenoms" filter showClear filterBy="nomPrenoms" 
                  placeholder={'Selectionner le propriétaire'} style={{width:'80%',float:'left',marginRight:'4px'}}/> 
                </span>
                <Button type='button' icon="pi pi-plus-circle" style={{width:'40px',float:'left'}} onClick={handleClickNouveauConcerne}/>
                {getFormErrorMessage('concerne')}
              </div>}
            <div className="field">
              <label className='LabelDeTitre'>Choisir le conteneur d'archivage *</label>
              <span className="p-float-label">
                <Dropdown id='conteneur' name='conteneur' value={formik.values.conteneur} options={conteneurData} 
                onChange={onConteneurChange} optionLabel="libelle" filter showClear filterBy="libelle" 
                placeholder="Selectionner un conteneur" style={{width:'80%'}}/>
              </span>
              {getFormErrorMessage('conteneur')}
            </div>
            <div className="field">
              <label className='LabelDeTitre'>Titre du document*</label>
              <InputText id="titre" name="titre" value={formik.values.titre} onChange={formik.handleChange} autoFocus 
              className={classNames({ 'p-invalid': isFormFieldValid('titre') })} 
                style={{width:'80%',backgroundColor:'#ffffe0',color:'#0a941a'}}/>
              <label htmlFor="titre" className={classNames({ 'p-error': isFormFieldValid('titre') })}></label>
              {getFormErrorMessage('titre')}
            </div>
            <div className="field">
              <label className='LabelDeTitre'>Date du document</label>
              <DatePicker id="dateDuDocument" name="dateDuDocument" selected={formik.values.dateDuDocument} 
                onChange={changeDate} locale="fr" isClearable={true} dateFormat="dd/MM/yyyy"/>
            </div>
            
            <div className="field">
              <label className='LabelDeTitre'> Description, Mots clés</label>
              <InputTextarea id="motsCles" name="motsCles" value={formik.values.motsCles} onChange={formik.handleChange}
               style={{height:'95px',backgroundColor:'#ffffe0',color:'#0a941a'}}/>
            </div>
          </div>

          <div className="Document-infos-right">
            <div className="field" style={{width:'100%'}}>
              <label className='LabelDeTitre' style={{width:'70%',float:'left'}}>Alerter les utilisateurs pouvant visualiser ce document</label>
              <div className="field-radiobutton" style={{width:'15%',float:'left'}} >
                  <RadioButton inputId="alert1" name="alerterUtilisateursDocument" value="true" onChange={onAlertRadioChange}
                    checked={formik.values.alerterUtilisateursDocument === 'true'} />
                  <label htmlFor="alert1">Oui</label>
              </div>
              <div className="field-radiobutton" style={{width:'15%',float:'left'}} >
                  <RadioButton inputId="alert2" name="alerterUtilisateursDocument" value="false" onChange={onAlertRadioChange} 
                    checked={formik.values.alerterUtilisateursDocument === 'false'} />
                  <label htmlFor="alert2">Non</label>
              </div>
            </div>
            <div className="field" style={{overflow:'auto', height:'350px',width:'100%',float:'left'}}>
              <label className='LabelDeTitre'>Importer des fichiers numériques *</label>
              <FileUpload id="fichiers[]"  name="fichiers[]"  multiple accept="*"
                      onSelect={onTemplateSelect} onError={onTemplateClear} onClear={onTemplateClear}
                      itemTemplate={itemTemplate} emptyTemplate={emptyTemplate}
                      chooseOptions={chooseOptions} uploadOptions={uploadOptions} cancelOptions={cancelOptions} />
              {getFormErrorMessage('fichiers')}
            </div>
            <div className="k-form-buttons">
              <Button type="submit"  icon="k-icon k-i-save" label="Enregistrer" className="mt-2"  style={{backgroundColor:'#6b9945'}}/>
            </div>
          </div>
          
          
          
          
      </form>
      </div>
        
     );
}
 
export default FormNewDocument;
import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { RadioButton } from 'primereact/radiobutton';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import DatePicker, { registerLocale } from "react-datepicker";
import fr from 'date-fns/locale/fr';
import "react-datepicker/dist/react-datepicker.css";
import { classNames } from 'primereact/utils';
import GetDataOnce from '../dal/GetDataOnce';
import SendFormData from '../dal/SendFormData';
import GetFileData from '../dal/GetFileData';
import { URL_PREFIX } from '../config/url-prefix';
import { TransformDate } from '../config/mainFunctions';
registerLocale('fr', fr)



const FormUpdateDocument = ({currentuser,doc,modeFormulaire}) => {
    
  const toast = useRef(null);
  const projet=URL_PREFIX;
  const valeurInitial={extraction:false,motsCles:doc.motsCles,numPage:1,dureeDeVie:doc.dureeDeVie,
    titre: doc.titre,conteneur_id:doc.conteneur_id,dateDuDocument:new Date(TransformDate(doc.dateDuDocument)),	physique:doc.physique};
 
  const UrlDocument=projet+'generic/lister?classe=ged.Document&id='+doc.id;
  const urlAffichage=projet+'ged/telechargerDocument?nom='+doc.url;
  const urlExtraction=projet+'ged/extraireMotsClesDocument?id='+doc.id+'&';
  const [ledocument,setLedocument]=useState(null);
  const [loadingExtraction,setloadingExtraction]=useState(false);
  const [numPageStyle,setNumPageStyle]=useState({display: 'none'})
 
  

/*   console.log("aaaaaaaaaaaaaaaaaa");
  console.log(doc.conteneur_id);
  console.log(doc.titre) */
 
  
  const formik = useFormik({
    initialValues: valeurInitial ,
    validate: (data) => {
        let errors = {};
        if (!data.titre) {
            errors.titre = 'Le titre est requis.';
        }
        
        return errors;
    },
    onSubmit: (data) => {
      
      var formData = new FormData();
      let url=projet+'ged/modifierDocument';
      
      formData.append("id",doc.id);
      formData.append("physique", data.physique);
      formData.append("titre", data.titre);
      formData.append("conteneur_id", data.conteneur_id);
      formData.append("motsCles", data.motsCles);
      formData.append("dateDuDocument", data.dateDuDocument.toLocaleDateString());
      formData.append("dureeDeVie", data.dureeDeVie);
      if (currentuser )
        formData.append("lastUserId",currentuser.id); 
      
      
      SendFormData(url,formData).then((r)=>{
        if(r.success)
          toast.current.show({severity:'success', summary: 'Success', detail:'Enregistrement effectué avec succès', life: 2000});
        else
          toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
      }) 
    }
  });
  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };
 
 
  useEffect (()=>{
    if(modeFormulaire==="C"){
      GetDataOnce(UrlDocument).then((rD)=>{
        formik.setValues(rD.data[0]);//assignation au formulaire
        formik.setFieldValue('dateDuDocument',new Date(TransformDate(rD.data[0].dateDuDocument)) );
      });
    }
    GetFileData(urlAffichage).then((r)=>{ setLedocument(URL.createObjectURL(r))});
   // eslint-disable-next-line
  },[urlAffichage]);

 
 
  const onAlertRadioChange = (e) => {
    formik.setFieldValue('alerterUtilisateursDocument',e.value);
    if(e.value==="true")
      setNumPageStyle({display:'block'});
    else
      setNumPageStyle({display:'none'});
  }
  const onNumPageChange = (e) => {
    formik.setFieldValue('numPage',e.value);
  }
  const onMotsClesChange = (e) => {
    formik.setFieldValue('motsCles',e.target.value);
  }
  const onDureeDeVieChange = (e) => {
    formik.setFieldValue('dureeDeVie',e.value);
  }
  const changeDate = (e) => {
    formik.setFieldValue("dateDuDocument",e);
  };
 
  const onExtractionClick = () => {
    setloadingExtraction(true);
    GetDataOnce(urlExtraction+'numPageOcr='+formik.values.numPage.toString()+'&lastUserId='+currentuser.id).then((reponse)=>{
      if(reponse.success)
        formik.setFieldValue('motsCles',formik.values.motsCles+'\r\n'+reponse.contenu);
      setloadingExtraction(false);
    });
  };




 




    return ( 
      <div > 
        <Toast ref={toast} />
       
        <div className="Update-document-left">
        
          <form onSubmit={formik.handleSubmit}  className="p-fluid">
            <div  style={{width:'100%',overflow:'auto', height:'435px'}}>
            <div className="field">
                <label className='LabelDeTitre' style={{float:'left',marginRight:'10px'}}>ARCHIVAGE PHYSIQUE ?</label>
                <div className="field-radiobutton" style={{float:'left',marginRight:'10px'}}>
                    <RadioButton inputId="physique1" name="physique" value="true" onChange={onAlertRadioChange}
                      checked={formik.values.extraction === true} />
                    <label htmlFor="alert1">Oui    </label>
                </div>
                <div className="field-radiobutton" style={{float:'left',marginRight:'10px'}}>
                    <RadioButton inputId="physique2" name="physique" value="false" onChange={onAlertRadioChange} 
                      checked={formik.values.extraction === false} />
                    <label htmlFor="alert2">Non</label>
                </div>
              </div>

              <div className="field">
                <label className='LabelDeTitre' style={{float:'left',marginRight:'10px'}}>Extraction Automatique de mots Clés ?</label>
                <div className="field-radiobutton" style={{float:'left',marginRight:'10px'}}>
                    <RadioButton inputId="alert1" name="extraction" value="true" onChange={onAlertRadioChange}
                      checked={formik.values.extraction === true} />
                    <label htmlFor="alert1">Oui    </label>
                </div>
                <div className="field-radiobutton" style={{float:'left',marginRight:'10px'}}>
                    <RadioButton inputId="alert2" name="extraction" value="false" onChange={onAlertRadioChange} 
                      checked={formik.values.extraction === false} />
                    <label htmlFor="alert2">Non</label>
                </div>
              </div>

              <div className="field" style={numPageStyle}>
                <label className='LabelDeTitre' style={{width:'100%'}}> Numéro de la Page à Extraire par OCR *</label>
                <InputNumber name="numPage" inputId="horizontal" value={formik.values.numPage} onValueChange={onNumPageChange} 
                  showButtons buttonLayout="horizontal" decrementButtonClassName="p-button-danger" incrementButtonClassName="p-button-success" 
                  incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" style={{width:'130px'}}/>
                <Button label="EXTRAIRE MOTS CLES" icon="k-icon k-i-categorize" loading={loadingExtraction} 
                  onClick={onExtractionClick} style={{width:'250px',marginLeft:'10px'}} />
              </div>

              <div className="field"  >
                <label className='LabelDeTitre' style={{width:'100%'}}> DESCRIPTION, MOTS CLES</label>
                <InputTextarea id="motsCles" name="motsCles" value={formik.values.motsCles} onChange={onMotsClesChange} 
                  autoFocus style={{height:'155px',width:'95%',fontSize:"12px"}}/>
              </div>

              

              <div className="field">
                <label className='LabelDeTitre'>TITRE DU DOCUMENT*</label>
                <InputText id="titre" name="titre" value={formik.values.titre} onChange={formik.handleChange} 
                className={classNames({ 'p-invalid': isFormFieldValid('titre') })} style={{width:'80%'}}/>
                <label htmlFor="titre" className={classNames({ 'p-error': isFormFieldValid('titre') })}></label>
                {getFormErrorMessage('titre')}
              </div>
              <div className="field">
                <label className='LabelDeTitre' style={{width:'100%'}}> DATE DU DOCUMENT</label>
                <DatePicker id="dateDuDocument" name="dateDuDocument" selected={formik.values.dateDuDocument} 
                onChange={changeDate} locale="fr" isClearable={true} dateFormat="dd/MM/yyyy" />
              </div>

              <div className="field">
                <label className='LabelDeTitre' style={{width:'100%'}}> DUREE DE VIE</label>
                <InputNumber inputId="dureeDeVie" name='dureeDeVie' value={formik.values.dureeDeVie} 
                  onValueChange={onDureeDeVieChange}  showButtons style={{width:'150px'}}/>
              </div>
            </div>
            <div className="k-form-buttons" style={{width:'95%'}}>
              <Button type="submit" icon="k-icon k-i-save" label="ENREGISTRER" className="mt-2" style={{backgroundColor:"#AD522D",color:"#FFFFFF",fontWeight:"bold"}}/>
            </div>
          </form>
        </div>

        <div className="Update-document-right" >
          <embed  src={ledocument } type="application/pdf" style={{width:'100%',height:"500px"}} />
        </div>
        
      </div>
        
     );
}
 
export default FormUpdateDocument;
import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Calendar } from 'primereact/calendar';
import { RadioButton } from 'primereact/radiobutton';
import { Button } from 'primereact/button';
import { URL_ETAT } from '../../config/url-prefix';
import EtatWindow from '../../dialogs/EtatWindow';


const FormEtatInterim = ({infosEtat,currentuser,modeFormulaire,typeform}) => {
   
  const toast = useRef(null);
  const valeurInitial={extension:".pdf",dateDebut:new Date((new Date()).getFullYear(), 0, 1),dateFin:new Date((new Date()).getFullYear(), 11, 31)};
  const [visibleEtatWindow,setVisibleEtatWindow]=useState(false);
  const[urlAffichage,setUrlAffichage]=useState('');

  

    const formik = useFormik({
      initialValues: valeurInitial ,
     validate: (data) => {
          let errors = {};
        if (!data.dateDebut) {
          errors.dateDebut = "La date de début est requise.";
        }
        if (!data.dateFin) {
          errors.dateFin = "La date de fin est requise.";
        }
        /* if (!data.anneeD) {
          errors.anneeD = "L'année de début est requise.";
        }
        if (!data.anneeF) {
          errors.anneeF = "L'année de fin est requise.";
        } */
          return errors;
      }, 
      onSubmit: (data) => {

        setUrlAffichage(URL_ETAT+infosEtat.nom+data.extension+'?dateDebut='+data.dateDebut.toLocaleDateString()+'&dateFin='+data.dateFin.toLocaleDateString());
        setVisibleEtatWindow(true);
         
      }
  });
  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };
 


  const onRadioChange = (e) => {
    formik.setFieldValue('extension',e.value);
  };
  const handleOnhideEtatWindow=()=>{
    setVisibleEtatWindow(false);
  };



    return ( 
      <div> 
        <Toast ref={toast} />

        <EtatWindow  header={infosEtat.libelle} visibilite={visibleEtatWindow} handleOnhide={handleOnhideEtatWindow}
         urlAffichage={urlAffichage}  styleWindow={{ width: '80%',height:"100%"}}/>

        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          <div className="field" style={{width:'100%'}}>
            <label className='LabelDeTitre' style={{width:'20%',float:'left'}}>Extension</label>
            <div className="field-radiobutton" style={{width:'20%',float:'left'}} >
                <RadioButton inputId="radio1" name="extension" value=".pdf" onChange={onRadioChange}
                  checked={formik.values.extension === '.pdf'} />
                <label htmlFor="radio1">PDF</label>
            </div>
            <div className="field-radiobutton" style={{width:'20%',float:'left'}} >
                <RadioButton inputId="radio2" name="extension" value=".xlsx" onChange={onRadioChange} 
                  checked={formik.values.extension === '.xlsx'} />
                <label htmlFor="radio2">EXECL</label>
            </div>
            <div className="field-radiobutton" style={{width:'20%',float:'left'}} >
                <RadioButton inputId="radio3" name="extension" value=".docx" onChange={onRadioChange} 
                  checked={formik.values.extension === '.docx'} />
                <label htmlFor="radio3">WORD</label>
            </div>
          </div>


          <div  className="field" style={{width:'48%',float:'left',marginRight:'10px'}}>
            <label className='LabelDeTitre'>Date Début *</label>
            <Calendar className='calendar' id="dateDebut" value={formik.values.dateDebut} 
              onChange={(e)=>(formik.setFieldValue("dateDebut",e.value))} dateFormat="dd/mm/yy" showIcon showButtonBar/>
              {getFormErrorMessage('dateDebut')}
          </div>

          <div  className="field" style={{width:'48%',float:'left'}}>
            <label className='LabelDeTitre'>Date Fin *</label>
            <Calendar className='calendar' id="dateFin" value={formik.values.dateFin} 
              onChange={(e)=>(formik.setFieldValue("dateFin",e.value))} dateFormat="dd/mm/yy" showIcon showButtonBar/>
              {getFormErrorMessage('dateFin')}
          </div>
          

          <div >
          <Button type="submit" label="Visualiser"  style={{width:"150px",float:"right"}}/>
          </div>
          
          
      </form>
      </div>
        
     );
}
 
export default FormEtatInterim;
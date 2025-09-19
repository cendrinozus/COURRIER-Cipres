import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dropdown } from 'primereact/dropdown';
import { RadioButton } from 'primereact/radiobutton';
import { Button } from 'primereact/button';
import GetDataOnce from '../../dal/GetDataOnce';
import { URL_PREFIX,URL_ETAT } from '../../config/url-prefix';
import EtatWindow from '../../dialogs/EtatWindow';
import { Calendar } from 'primereact/calendar';


const FormChoixDate = ({infosEtat,currentuser,modeFormulaire}) => {
   
  const toast = useRef(null);
  const valeurInitial={extension:".pdf", etatFinancier:null,dateDebut:new Date((new Date()).getFullYear(), 0, 1) , dateFin:new Date()};
  const [visibleEtatWindow,setVisibleEtatWindow]=useState(false);
  const[urlAffichage,setUrlAffichage]=useState('');

  

    const formik = useFormik({
      initialValues: valeurInitial ,
     /*  validate: (data) => {
          let errors = {};
        if (!data.etatFinancier) {
          errors.etatFinancier = "L'état financier est requis.";
        }
          return errors;
      }, */
      onSubmit: (data) => {

        /* setUrlAffichage(URL_ETAT+infosEtat.nom+data.extension+'?anneeN='+data.etatFinancier.annee); */
        setUrlAffichage(URL_ETAT+infosEtat.nom+data.extension+'?dateDebut='+data.dateDebut.toLocaleDateString()+
          '&dateFin='+data.dateFin.toLocaleDateString());
        setVisibleEtatWindow(true);
         
      }
  });
  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };
 
 
/*  useEffect (()=>{
  GetDataOnce(UrlEtat).then((rD)=>{
    setEtatData(rD.data);
  });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[UrlEtat]) */

  const onRadioChange = (e) => {
    formik.setFieldValue('extension',e.value);
  }
  const handleOnhideEtatWindow=()=>{
    setVisibleEtatWindow(false);
  }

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

          <div className="field" style={{width:'100%'}}>
            <div   style={{width:'100%', float:"left", marginBottom:"5px"}}>
              <label className='LabelDeTitre'>Date Début </label>
              <Calendar className='calendar' id="dateDebut"  value={formik.values.dateDebut}
                onChange={(e)=>(formik.setFieldValue("dateDebut",e.value))} dateFormat="dd/mm/yy" showIcon showButtonBar/>
                 {getFormErrorMessage('dateDebut')}
            </div>

            <div   style={{width:'100%', float:"left", marginBottom:"5px"}}>
              <label className='LabelDeTitre'>Date Fin </label>
              <Calendar className='calendar' id="dateFin"  value={formik.values.dateFin}
               onChange={(e)=>(formik.setFieldValue("dateFin",e.value))} dateFormat="dd/mm/yy" showIcon showButtonBar/>
                {getFormErrorMessage('dateFin')}
            </div>
            
          </div>



      
          
          {modeFormulaire==='V'?'':(<div className="k-form-buttons">
          <Button type="submit" label="Visualiser" className="mt-2" />
          </div>)}
          
      </form>
      </div>
        
     );
}
 
export default FormChoixDate;
import React, { useRef,useState } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { URL_PREFIX } from '../config/url-prefix';
import AffichageWindow from '../dialogs/AffichageWindow';
import { Calendar } from 'primereact/calendar';


const FormListeCourrier = ({currentuser,typeform}) => {
   
  const toast = useRef(null);
  const valeurInitial={dateDebut:new Date(), dateFin:new Date()};
  const [visibleAffichageWindow,setVisibleAffichageWindow]=useState(false);
  const[urlAffichage,setUrlAffichage]=useState('');
  const [titreFenetre,setTitreFenetre]=useState("");

  

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
        if (!data.dateDebut) {
          errors.dateDebut = "La date début est requise.";
        }
        if (!data.dateFin) {
          errors.dateFin = "La date de fin est requise.";
        }
          return errors;
      },
      onSubmit: (data) => {

        setUrlAffichage(URL_PREFIX+"gec/listerCourrierEnregistres?typeCourrier="+(typeform==="liste_CourrierArrivee"?"arrivee":"depart")+
        "&dateDebut="+ data.dateDebut.toLocaleDateString()+"&dateFin="+ data.dateFin.toLocaleDateString());
        setTitreFenetre("LISTE DES COURRIERS ENTRE LE "+ data.dateDebut.toLocaleDateString()+" ET LE "+ data.dateFin.toLocaleDateString());
        setVisibleAffichageWindow(true);
         
      }
  });
  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };
 
 
  const handleOnhideAffichageWindow=()=>{
    setVisibleAffichageWindow(false);
  }

    return ( 
      <div> 
        <Toast ref={toast} />

        {visibleAffichageWindow&&<AffichageWindow urlAffichage={urlAffichage} typeAffichage={"listeCourrier"} header={titreFenetre} classe={typeform}
          visibilite={visibleAffichageWindow} handleOnhide={handleOnhideAffichageWindow} currentuser={currentuser} styleWindow={{ width: '90%',height:'100%'}}/>}


        <form onSubmit={formik.handleSubmit}  className="p-fluid">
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
          
          <center>
          <Button type="submit" label="Lister" 
            style={{width:'100px', marginTop:"10px",height:"30px",backgroundColor:"#AD522D",color:"#FFFFFF",fontWeight:"bold"}} />
          </center>
         
          
      </form>
      </div>
        
     );
}
 
export default FormListeCourrier;
import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dropdown } from 'primereact/dropdown';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import GetDataOnce from '../dal/GetDataOnce';
import SendFormData from '../dal/SendFormData';
import { URL_PREFIX } from '../config/url-prefix';


const ChangementConteneurWindow = ({documentids,currentuser,handleOnhideChangementConteneur,
  visibilite,typeForm}) => {
  const toast = useRef(null);
  const valeurInitial={ conteneur:null};
  const [loading,setLoading]=useState(false);
  
  const UrlConteneur=URL_PREFIX+'gec/getConteneursBureau?type=Classeur&idBureau='+currentuser.bureauId+'&natureContenu=Courriers';
  const [conteneurData, setConteneurData] = useState([]);

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.conteneur) {
            errors.conteneur = 'Le conteneur est requis.';
          } 
          
          return errors;
      },
      onSubmit: (data) => {
          setLoading(true);
          //suppression des json inutile 
          var formData = new FormData();
          formData.append("ids",documentids);
          formData.append("conteneurId",data.conteneur.id);
          formData.append("classe",typeForm.startsWith("MesArrivee")?"gec.CourrierArrivee":"gec.CourrierDepart");
          formData.append("utilisateurId",currentuser.id);
          let url=URL_PREFIX+'gec/archiverCourriers';;
          

          //envoi base de donnee
          SendFormData(url,formData).then((r)=>{
            if(r.success)
            {
              toast.current.show({severity:'success', summary: 'Success', detail:'Enregistrement effectué avec succès', life: 2000});
              handleOnhideChangementConteneur();
            }
            else
              toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
              setLoading(false);
            })
          formik.resetForm();
      }
  });
  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };
 
 
  useEffect (()=>{
    GetDataOnce(UrlConteneur).then((rP)=>{//recupération des conteneurs
      setConteneurData(rP.data);
    });
  },[UrlConteneur]);
 

 


    return ( 
      <div> 
        <Dialog header="ARCHIVAGE DU COURRIER" visible={visibilite} style={{ width: '550px'}} 
          onHide={handleOnhideChangementConteneur} position="top"    contentStyle={{ height: '100%' }}>
          <Toast ref={toast} />
          <form onSubmit={formik.handleSubmit}  className="p-fluid">
            <div className="field">
              <label className='LabelDeTitre'>Choisir le conteneur d'archivage *</label>
              <span className="p-float-label">
                <Dropdown id='conteneur' name='conteneur' value={formik.values.conteneur} options={conteneurData} 
                onChange={(e)=>( formik.setFieldValue('conteneur',e.value))} optionLabel="libelle" 
                filter showClear filterBy="libelle"
                placeholder="Selectionner un conteneur" style={{width:'80%'}}/>
              </span>
              {getFormErrorMessage('conteneur')}
            </div>
            <div className="k-form-buttons">
              <Button type="submit" label="Enregistrer" className="mt-2" loading={loading}/>
            </div>
          </form>
        </Dialog>
      </div>
        
     );
}
 
export default ChangementConteneurWindow;
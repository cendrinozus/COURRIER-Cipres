import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dropdown } from 'primereact/dropdown';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import GetDataOnce from '../dal/GetDataOnce';
import SendFormData from '../dal/SendFormData';
import { URL_PREFIX } from '../config/url-prefix';


const SoumettreCourrierWindow = ({id,currentuser,handleOnhide,visibilite,typeform,handleRechargement}) => {
  const toast = useRef(null);
  const valeurInitial={ utilisateur:null};
  const [loading,setLoading]=useState(false);
  
  const UrlUtilisateur=URL_PREFIX+'generic/lister?vue=vue_generic_utilisateur';
  const [utilisateurData, setUtilisateurData] = useState([]);

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.utilisateur) {
            errors.utilisateur = 'Veuillez choisir un utilisateur.';
          } 
          
          return errors;
      },
      onSubmit: (data) => {
          setLoading(true);
          handleRechargement(false);
          //suppression des json inutile 
          var formData = new FormData();
          formData.append("ids",id);
          formData.append("utilisateur_id",data.utilisateur.id);
          formData.append("lastUserId",currentuser.id);
          formData.append("classe",typeform==="CourrierArrivee"?"ged.CourrierArrivee":"ged.CourrierDepart");
          let url=URL_PREFIX+'ged/SoumettreCourrier';
          
          //envoi base de donnee
          SendFormData(url,formData).then((r)=>{
            if(r.success){
              toast.current.show({severity:'success', summary: 'Success', detail:'Enregistrement effectué avec succès', life: 2000});
              handleRechargement(true);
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
    GetDataOnce(UrlUtilisateur).then((rP)=>{//recupération des conteneurs
      setUtilisateurData(rP.data);
    });
  },[UrlUtilisateur]);
 
 
 


    return ( 
      <div> 
        <Dialog header="TRANSFERT D'UN COURRIER" visible={visibilite} style={{ width: '550px'}} 
          onHide={handleOnhide} position="top"  modal  contentStyle={{ height: '100%' }}>
          <Toast ref={toast} />
          <form onSubmit={formik.handleSubmit}  className="p-fluid">
            <div className="field">
              <label className='LabelDeTitre'>Choisir l'utilisateur pouvant approuver le courrier *</label>
              <span className="p-float-label">
                <Dropdown id='utilisateur' name='utilisateur' value={formik.values.utilisateur} options={utilisateurData} 
                onChange={(e)=>( formik.setFieldValue('utilisateur',e.value))} optionLabel="NomPrenoms" filter showClear filterBy="NomPrenoms" 
                placeholder="Selectionner un utilisateur" style={{width:'80%'}}/>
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
 
export default SoumettreCourrierWindow;
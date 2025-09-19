import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';
import SendFormData from '../dal/SendFormData';


const FormClasseur = ({id,currentuser,visibilite,handleOnhide,modeFormulaire}) => {
  const projet=URL_PREFIX;
  const toast = useRef(null);
  //const sensContenu = [{name: 'Sortant', key: 'SORTANT'}, {name: 'Entrant', key: 'ENTRANT'}];
  const valeurInitial={ type: {valeur:'Classeur'},description: " ",casier:null,createur:null,etat:'COURANT'};
  const UrlConteur=projet+'generic/lister?classe=gec.Cconteneur&id='+id.toString();
  const UrlCompartiment=URL_PREFIX+'gec/getMesCasiersNonPleins?idBureau='+currentuser.bureauId;
  const [compartimentData, setCompartimentData] = useState([]);

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.type) {
              errors.type = 'Le type de boite est requis.';
          }
          if (!data.casier) {
              errors.casier = 'Le casier est requis.';
          }
          return errors;
      },
      onSubmit: (data) => {

        var formData = new FormData();
        let url=URL_PREFIX+'generic/ajouter';
  
        if(modeFormulaire==="U"){ //en cas de modification
          url=URL_PREFIX+'generic/modifier';
          formData.append("id", id);
        }
  
        formData.append("classe","gec.Cconteneur");
        formData.append("utilisateurId", currentuser.id);
        formData.append("lastUserId",currentuser.id);
        formData.append("natureContenu","Courriers");
        formData.append("type","Classeur");
        formData.append("casier_id",data.casier.id);
        formData.append("description",data.description);
          //envoi base de donnee
        SendFormData(url,formData).then((r)=>{
          if(r.success)
            toast.current.show({severity:'success', summary: 'Success', detail:'Enregistrement effectué avec succès', life: 2000});
          else
            toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
        });
        formik.resetForm();
      }
  });
  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };
 
 
  useEffect (()=>{
    GetDataOnce(UrlCompartiment).then((rC)=>{
      setCompartimentData(rC.data);//compartiments
      if(id!==-1){// en cas de modification récuperation des valeurs
        GetDataOnce(UrlConteur).then((rCT)=>{
          formik.setValues(rCT.data[0]);//assignation au formulaire
          //assignation  aux dropdown
          formik.setFieldValue('type',{valeur:rCT.data[0].type})
          formik.setFieldValue('casier',rC.data.find((compt)=>(compt.id===rCT.data[0].casier_id)) );
        });
      }  
      
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[UrlCompartiment,id]);

 


    return ( 
      <div> 
         <Dialog header={"ENREGISTREMENT CLASSEUR"} visible={visibilite} style={{ width: '40%',height:'70%'}} 
          onHide={handleOnhide} position="top-right" modal  >

          <Toast ref={toast} />
          <form onSubmit={formik.handleSubmit}  className="p-fluid">
            <div className="field">
              <label className='LabelDeTitre' style={{width:'100%'}}> (Bureau | Armoire | Palette | Casier ) *</label>
              <span className="p-float-label">
                <Dropdown id='casier' name='casier' value={formik.values.casier} options={compartimentData} 
                onChange={(e)=>( formik.setFieldValue('casier',e.value))} optionLabel="description" filter showClear filterBy="description" 
                placeholder="Selectionner un emplacement pour le classeur"/>
              </span>
              {getFormErrorMessage('casier')}
            </div>

            <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}>Description</label>
              <span className="p-float-label">
                  <InputTextarea id="description" name="description" value={formik.values.description} 
                  onChange={formik.handleChange}  style={{width:'100%', height:"130px"}}/>
              </span>
            </div>
            
            {modeFormulaire==='V'?'':(<div className="k-form-buttons">
            <Button type="submit" label="Enregistrer" className="mt-2" />
            </div>)}
            
          </form>

        </Dialog>
        
      </div>
        
     );
}
 
export default FormClasseur;
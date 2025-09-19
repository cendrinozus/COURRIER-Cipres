import React, { useRef  } from 'react';
import { Toast } from 'primereact/toast';
import { Input } from "@progress/kendo-react-inputs";
import { Form, Field, FormElement } from "@progress/kendo-react-form";
import { FormRadioGroup,FormTextArea } from "../config/form-components";
import SendData from "../dal/SendData";
import GetData from '../dal/GetData';
import { URL_PREFIX } from '../config/url-prefix';
import SendFormData from '../dal/SendFormData';
const requiredValidator = (value) => value ? "" : "Attention! Ce champ est requis.";


const FormProfil = ({id,currentuser,modeFormulaire,typeform}) => {
    
    const toast = useRef(null);
    const projet=URL_PREFIX;
    const ajoutAutomatiqueDroits = [{label: "Oui",value: 1},{ label: "Non",value: 0}];
    
    const valeurInitial={ nom: "",description: " ",ajoutAutomatiqueDroits:0};
    
    const {data:valeur,Isloadind,Erreur}=GetData(projet+'generic/lister?classe=generic.'+typeform+'&id='+id.toString());

    if (Isloadind) {
      return <div>En cours de traitement...</div>;
    }
    if (Erreur ) {
      return <div>{Erreur}</div>;
    }
    
    const handleSubmit = (dataItem) =>{
     
      var formData = new FormData();
      let url=projet+'generic/ajouter';
      if(modeFormulaire==="U"){ //en cas de modification
        url=URL_PREFIX+'generic/modifier';
        formData.append("id", id);
      }
      else if(modeFormulaire==="D")
        formData.append("id", -1);

      formData.append("classe", 'generic.'+typeform);
      formData.append("lastUserId", currentuser.id);
      formData.append("ajoutAutomatiqueDroits", dataItem.ajoutAutomatiqueDroits);
      formData.append("description", dataItem.description);
      formData.append("nom", dataItem.nom);
      
       SendFormData(url,formData).then((r)=>{
          if(r.success)
            toast.current.show({severity:'success', summary: 'Success', detail:'Enregistrement effectué avec succès', life: 2000});
          else
            toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
        }) 
    } 

    return ( 
      <div> 
        <Toast ref={toast} />
        <Form
          initialValues={id===-1?valeurInitial:valeur.data[0]}
          onSubmit={handleSubmit}
          render={(formRenderProps) => (
            <FormElement
              style={{maxWidth: 650,}} >
              <fieldset className={"k-form-fieldset"}>
                <div className="mb-3">
                  <Field name={"nom"} component={Input} label={"Nom (*)"} className="form-input" validator={requiredValidator}/>
                </div>
                <div className="mb-4">
                  <Field id={"ajoutAutomatiqueDroits"} name={"ajoutAutomatiqueDroits"} label={"Ajout automatique des droits générés"} 
                    layout={"horizontal"} component={FormRadioGroup} data={ajoutAutomatiqueDroits}/>
                </div>
                <div className="mb-4">
                  <Field id={"description"} name={"description"} label={"Description"} component={FormTextArea}/>
                </div>
              </fieldset>
              {modeFormulaire==='V'?'':(<div className="k-form-buttons">
                <button
                  type={"submit"}
                  className="k-button k-button-md k-rounded-md k-button-solid k-button-solid-base" 
                  disabled={!formRenderProps.allowSubmit}>
                  Enregistrer
                </button>
              </div>)}
              
            </FormElement>
          )}
        />
      </div>
        
     );
}
 
export default FormProfil;
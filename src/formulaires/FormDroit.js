import React, { useRef  } from 'react';
import { Toast } from 'primereact/toast';
import { Input } from "@progress/kendo-react-inputs";
import { FormTextArea } from "../config/form-components";
import { Form, Field, FormElement } from "@progress/kendo-react-form";
import SendData from "../dal/SendData";
import GetData from '../dal/GetData';
import { URL_PREFIX } from '../config/url-prefix';
const requiredValidator = (value) => value ? "" : "Attention! Ce champ est requis.";


const FormDroit = ({id,currentuser,modeFormulaire,typeform}) => {
    
    const toast = useRef(null);
    const projet=URL_PREFIX;
    const valeurInitial={ libelle: "",code: "",menu: "",description:"",module:""};
    
    const {data:valeur,Isloadind,Erreur}=GetData(projet+'generic/lister?classe=generic.'+typeform+'&id='+id.toString());

    if (Isloadind) {
      return <div>En cours de traitement...</div>;
    }
    if (Erreur ) {
      return <div>{Erreur}</div>;
    }
    
    const handleSubmit = (dataItem) =>{
      let infosToSend={...dataItem,classe:'generic.'+typeform,lastUserId:currentuser.id};
      let url=projet+'generic/ajouter';
      if(id!==-1)
        url=projet+'generic/modifier';
      if(modeFormulaire==="D")
        infosToSend={...infosToSend,id:"-1"};
      
      SendData(url,infosToSend).then((r)=>{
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
                  <Field name={"code"} component={Input} label={"Code (*)"} className="form-input" validator={requiredValidator}/>
                </div>
    
                <div className="mb-3">
                  <Field name={"libelle"} component={Input} label={"Libellé (*)"} className="form-input" validator={requiredValidator}/>
                </div>

                <div className="mb-3">
                  <Field name={"menu"} component={Input} label={"Menu (*)"} className="form-input" validator={requiredValidator} />
                </div>
    
                <div className="mb-3">
                  <Field name={"module"} component={Input} label={"Module (*)"} className="form-input" validator={requiredValidator} />
                </div>
                
                <div className="mb-4">
                  <Field id={"description"} name={"description"} label={"Description"} component={FormTextArea} className="form-input"/>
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
 
export default FormDroit;
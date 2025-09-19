import React, { useRef  } from 'react';
import { Toast } from 'primereact/toast';
import { Input } from "@progress/kendo-react-inputs";
import { Form, Field, FormElement } from "@progress/kendo-react-form";
import { FormRadioGroup,FormNumericTextBox } from "../config/form-components";
import GetData from '../dal/GetData';
import { URL_PREFIX } from '../config/url-prefix';
import SendFormData from '../dal/SendFormData';
const requiredValidator = (value) => value ? "" : "Attention! Ce champ est requis.";

const FormSousTypeCourrierDepart = ({Type_or_Soustype,currentuser,modeFormulaire,typeform}) => {
    let TypeCourrier_id='-1';
    let idSousType='';
    let URLSousType=URL_PREFIX+'generic/lister?classe=gec.'+typeform+'&id=-1';
    if(modeFormulaire!=="N"){
      idSousType=Type_or_Soustype;
      URLSousType=URL_PREFIX+'generic/lister?classe=gec.'+typeform+'&id='+idSousType;
    }
    else{
      if(Type_or_Soustype.typeCourrierDepart_id ){//ici à partir de sous type, on crée sous type
        
        idSousType=Type_or_Soustype.id;
        TypeCourrier_id=Type_or_Soustype.typeCourrierDepart_id ;
        URLSousType=URL_PREFIX+'generic/lister?classe=gec.'+typeform+'&id='+idSousType;
      }
      else{//ICI à partir de type on crée sous type
        TypeCourrier_id=Type_or_Soustype.id;
      }
    }

    const toast = useRef(null);
    const feuille  = [{label: "Oui",value: 0},{ label: "Non",value: 1}];
    
    const valeurInitial={code:"", nom: "",feuille: 0,dureeDeVie: 999,typeCourrierDepart_id:TypeCourrier_id,sousTypeCourrierDepart_id:idSousType};
    

    
    const {data:valeur,Isloadind,Erreur}=GetData(URLSousType);

    if (Isloadind) {
      return <div>En cours de traitement...</div>;
    }
    if (Erreur ) {
      return <div>{Erreur}</div>;
    }
    
    const handleSubmit = (dataItem) =>{
      var formData = new FormData();
            let url=URL_PREFIX+'generic/ajouter';
            formData.append("classe",'gec.'+typeform);  
            for(let valeur in dataItem){
              if(dataItem[valeur]!==null)
                formData.append(valeur, dataItem[valeur]);
            }  
            formData.append("lastUserId",currentuser.id);
            if(modeFormulaire==="U"){ //en cas de modification
              url=URL_PREFIX+'generic/modifier';
            }
            else if(modeFormulaire==="D")
              formData.append("id", -1);
    
           
     
          //envoi base de donnee
          SendFormData(url,formData).then((r)=>{
            if(r.success)
              toast.current.show({severity:'success', summary: 'Success', detail:'Enregistrement effectué avec succès', life: 2000});
            else
              if(r.message)
                toast.current.show({severity:'error', summary: 'Echec', detail:r.message, life: 7000});
              else
                toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
          })
    } 

    return ( 
      <div> 
        <Toast ref={toast} />
        <Form
          initialValues={modeFormulaire==="N"?valeurInitial:valeur.data[0]}
          onSubmit={handleSubmit}
          render={(formRenderProps) => (
            <FormElement
              style={{maxWidth: 650,}} >
              <fieldset className={"k-form-fieldset"}>
                <div className="mb-3">
                  <Field name={"code"} component={Input} label={"Code (*)"} className="form-input" validator={requiredValidator}/>
                </div>
                <div className="mb-3">
                  <Field name={"nom"} component={Input} label={"Libellé (*)"} className="form-input" validator={requiredValidator}/>
                </div>

                <div className="mb-4">
                  <Field id={"feuille"} name={"feuille"} label={"Admet des sous-types?"} layout={"horizontal"} 
                    component={FormRadioGroup} data={feuille} disabled={modeFormulaire==="U"&&valeur&&valeur.data[0]&&valeur.data[0].totalElements >0}/>
                </div>
    
                <div className="mb-3">
                  <Field name={"dureeDeVie"} label={"Durée de vie (*)"} className="form-input" format={"n0"}
                    component={FormNumericTextBox} validator={requiredValidator} />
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
 
export default FormSousTypeCourrierDepart;
import React, { useRef,useState,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';
import SendFormData from '../dal/SendFormData';


const FormConteneur = ({id,currentuser,modeFormulaire,typeform}) => {
  const toast = useRef(null);
  
  const valeurInitial={ type: {valeur:'Boite'},description: " ",compartiment:null,typeDocument:null,
    sousTypeDocument:null,lastUserId:currentuser.id};
  const typeData=[{valeur:'Boite'},{valeur:'Classeur'},{valeur:'Sangle'}];
  const UrlConteur=URL_PREFIX+'generic/lister?classe=ged.'+typeform+'&id='+id.toString();
  const UrlTypeDocument=URL_PREFIX+'generic/lister?vue=vue_ged_type_document';
  //const UrlSousTypeDocument=projet+'generic/lister?classe=ged.SousTypeDocument';
  const UrlSousTypeDocument=URL_PREFIX+'generic/lister?vue=vue_ged_sous_type_document_feuille';
  const UrlCompartiment=URL_PREFIX+'generic/lister?classe=ged.Compartiment';
  const [typeDocumentData, setTypeDocumentData] = useState([]);
  const [sousTypeDocumentData, setSousTypeDocumentData] = useState([]);
  const [sousTypeDocumentDataDefault, setSousTypeDocumentDataDefault] = useState([]);
  const [compartimentData, setCompartimentData] = useState([]);

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.type) {
              errors.type = 'Le type de boite est requis.';
          }
          if (!data.typeDocument) {
              errors.typeDocument = 'Le type de document est requis.';
          }
          if(!data.sousTypeDocument) {
            errors.sousTypeDocument = 'Le sous-type de document est requis.';
          }
          /* if(!data.compartiment) {
            errors.compartiment = 'La localisation du conteneur est requise.';
          } */
          return errors;
      },
      onSubmit: (data) => {
          
            var formData = new FormData();
            let url=URL_PREFIX+'generic/ajouter';
            formData.append("classe",'ged.'+typeform);  
            for(let valeur in data){
              if(data[valeur]!==null)
                formData.append(valeur, data[valeur]);
            }  
            formData.append("lastUserId",currentuser.id);
            if(modeFormulaire==="U"){ //en cas de modification
              url=URL_PREFIX+'generic/modifier';
            }
            else if(modeFormulaire==="D")
              formData.append("id", -1);
    
            if(data.type)
              formData.set("type", data.type.valeur);
            if(data.compartiment)
              formData.set("compartiment_id", data.compartiment.id);
            if(data.sousTypeDocument)
              formData.set("sousTypeDocument_id", data.sousTypeDocument.id);
            if(data.typeDocument)
              formData.set("typeDocument_id", data.typeDocument.id);
      
            formData.delete('compartiment');
            formData.delete('sousTypeDocument');
            formData.delete('typeDocument');
     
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
      GetDataOnce(UrlTypeDocument).then((rT)=>{
        setTypeDocumentData(rT.data);//type documents
        GetDataOnce(UrlSousTypeDocument).then((rS)=>{
          setSousTypeDocumentDataDefault(rS.data);//sous type documents
          if(id!==-1){// en cas de modification récuperation des valeurs
            setSousTypeDocumentData(rS.data);
            GetDataOnce(UrlConteur).then((rCT)=>{
              formik.setValues(rCT.data[0]);//assignation au formulaire
              //assignation  aux dropdown
              formik.setFieldValue('type',{valeur:rCT.data[0].type})
              let typeDocument=rT.data.find((typedoc)=>(typedoc.id===rCT.data[0].typeDocument_id));
              formik.setFieldValue('typeDocument',typeDocument );// on filtre le profil et on récupère celui qui conrrestion à profil_id de groupe
              formik.setFieldValue('sousTypeDocument',rS.data.find((Soustypedoc)=>(Soustypedoc.id===rCT.data[0].sousTypeDocument_id)) );
              formik.setFieldValue('compartiment',rC.data.find((compt)=>(compt.id===rCT.data[0].compartiment_id)) );
              
            });
          }  
        });
      });
      
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[UrlCompartiment,UrlTypeDocument,UrlSousTypeDocument,id]);

  const onTypeDocumentChange=(e)=>{
      formik.setFieldValue('typeDocument',e.value);
      let leSousType=sousTypeDocumentDataDefault.filter(
        (sous)=>(sous.typeDocument_id===e.value.id)
        );
      setSousTypeDocumentData(leSousType);
  }
  
 
 


    return ( 
      <div> 
        <Toast ref={toast} />
        <form onSubmit={formik.handleSubmit}  className="p-fluid">
          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Type *</label>
            <Dropdown id='type' name='type' value={formik.values.type} options={typeData} autoFocus 
              onChange={(e)=>( formik.setFieldValue('type',e.value))} optionLabel="valeur" placeholder="Selectionner un type"/>
            {getFormErrorMessage('type')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Type de documents *</label>
            <span className="p-float-label">
              <Dropdown id='typeDocument' name='typeDocument' value={formik.values.typeDocument} options={typeDocumentData} 
              onChange={onTypeDocumentChange} optionLabel="nom" filter showClear filterBy="nom" 
              placeholder="Selectionner un type document"/>
            </span>
            {getFormErrorMessage('typeDocument')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Sous Type de documents *</label>
              <span className="p-float-label">
              <Dropdown id='sousTypeDocument' name='sousTypeDocument' value={formik.values.sousTypeDocument} options={sousTypeDocumentData} 
              onChange={(e)=>( formik.setFieldValue('sousTypeDocument',e.value))} optionLabel="nom" filter showClear filterBy="nom" 
              placeholder="Selectionner un sous type de document"/>
            </span>
            {getFormErrorMessage('sousTypeDocument')}
          </div>

          <div className="field">
            <label className='LabelDeTitre' style={{width:'100%'}}> Localisation (Salle | Armoire | Palette | Compartiment | ) </label>
            <span className="p-float-label">
              <Dropdown id='compartiment' name='compartiment' value={formik.values.compartiment} options={compartimentData} 
              onChange={(e)=>( formik.setFieldValue('compartiment',e.value))} optionLabel="description" filter showClear filterBy="description" 
              placeholder="Selectionner un emplacement pour le coneteur"/>
            </span>
            {getFormErrorMessage('compartiment')}
          </div>

          <div className="field">
          <label className='LabelDeTitre' style={{width:'100%'}}>Description</label>
            <span className="p-float-label">
                <InputTextarea id="description" name="description" value={formik.values.description} onChange={formik.handleChange} />
            </span>
          </div>
          
          {modeFormulaire==='V'?'':(<div className="k-form-buttons">
          <Button type="submit" label="Enregistrer" className="mt-2" />
          </div>)}
          
      </form>
      </div>
        
     );
}
 
export default FormConteneur;
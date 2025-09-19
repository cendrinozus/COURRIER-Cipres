import React, { useRef,useState } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { InputTextarea } from 'primereact/inputtextarea';
import { FileUpload } from 'primereact/fileupload';
import { Tag } from 'primereact/tag';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import SendFormData from '../dal/SendFormData';
import { URL_PREFIX } from '../config/url-prefix';


const JoindrePieceWindow = ({id,handleOnhide,visibilite,classe,currentuser}) => {
  const toast = useRef(null);
  const valeurInitial={ fichiers:null,description:' '};
  const [loading,setLoading]=useState(false);
  
  const chooseOptions = {label: 'Importer', icon: 'pi pi-fw pi-plus',style:{height: '30px',fontSize:'15px'}};
  const cancelOptions = {label: 'Annuler', icon: 'pi pi-times', className: 'p-button-danger',style:{height: '30px',fontSize:'15px'}};
  const uploadOptions = {style:{display: 'none'}};
  const [fileState]=useState({files: []});

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if(fileState.files.length===0) {
            errors.fichiers = 'Vous devez choisir un fichier.';
          }
                    
          return errors;
      },
      onSubmit: (data) => {
          setLoading(true);
          //suppression des json inutile 
          var formData = new FormData();
          formData.append("id",id);
          for (let i = 0; i < fileState.files.length; i++) {
            formData.append("fichiers[]", fileState.files[i]);
          }
          formData.append("description",data.description);
          
          formData.append("lastUserId",currentuser.id);
          let url='';
          if(classe==="ged.Document")
            url=URL_PREFIX+'ged/joindrePieceAuDocument';
          else
          {
            url=URL_PREFIX+'ged/joindrePieceAuCourrier';
            formData.append("classe",classe);
          }
            
         
          //envoi base de donnee
          SendFormData(url,formData).then((r)=>{
            if(r.success)
              toast.current.show({severity:'success', summary: 'Success', detail:'Enregistrement effectué avec succès', life: 2000});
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
 
  const onTemplateSelect = (e) => {
    for (let i = 0; i < e.files.length; i++) {
      fileState.files.push(e.files[i]);
    }
    
  }


  const onTemplateRemove = (file, callback) => {
    if(fileState.files.includes(file))
    {
      let filteredFile = fileState.files.filter(function(value){return value !==file;});
      fileState.files=filteredFile;
      callback();
    } 
  }


  const onTemplateClear = () => {
    fileState.files.length=0;
  }


  const itemTemplate = (file, props) => {
    return (
      <div className="flex align-items-center flex-wrap" >
          <div className="flex align-items-center" style={{width: '75%'}} >
              <span className="flex flex-column text-left ml-2">
                  {file.name}
                  <small>{new Date().toLocaleDateString()}</small>
              </span>
          </div>
          <Tag value={props.formatSize} severity="warning" className="px-1 py-1" />
          <Button type="button" icon="pi pi-times" className="p-button-outlined p-button-rounded p-button-danger ml-auto" onClick={() => onTemplateRemove(file, props.onRemove)} />
      </div>
    )
  }

  const emptyTemplate = () => {
    return (
        <div className="flex align-items-center flex-column"  style={{height: '100px'}}>
            <i className="pi pi-image mt-1 p-1" style={{'fontSize': '5em', borderRadius: '50%', backgroundColor: 'var(--surface-b)', color: 'var(--surface-d)'}}></i>
            <span style={{'fontSize': '1.2em', color: 'var(--text-color-secondary)'}} className="my-1">Déplacer les fichiers à importer ici.</span>
        </div>
    )
  }

   


    return ( 
      <div> 
        <Dialog header="JOINDRE DES DOCUMENTS ADDITIFS" visible={visibilite} style={{ width: '40%'}} 
          onHide={handleOnhide} position="top"  modal  contentStyle={{ height: '100%' }}>
          <Toast ref={toast} />
          <form onSubmit={formik.handleSubmit}  className="p-fluid">

            <div className="field" style={{overflow:'auto', height:'260px',width:'100%'}}>
              <label className='LabelDeTitre'>Importer des fichiers à joindre *</label>
              <FileUpload id="fichiers[]"  name="fichiers[]"  multiple accept="*"
                      onSelect={onTemplateSelect} onError={onTemplateClear} onClear={onTemplateClear}
                      itemTemplate={itemTemplate} emptyTemplate={emptyTemplate}
                      chooseOptions={chooseOptions} uploadOptions={uploadOptions} cancelOptions={cancelOptions} />
              {getFormErrorMessage('fichiers')}
            </div>
            <div className="field">
              <label className='LabelDeTitre'> Description, Mots clés</label>
              <InputTextarea id="description" name="description" value={formik.values.description} onChange={formik.handleChange} 
                style={{height:'80px'}}/>
            </div>
            <div className="k-form-buttons">
              <Button type="submit" label="Enregistrer" className="mt-2" loading={loading}/>
            </div>
          </form>
        </Dialog>
      </div>
        
     );
}
 
export default JoindrePieceWindow;
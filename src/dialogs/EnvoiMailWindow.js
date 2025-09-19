import React, { useRef,useEffect } from 'react';
import { useFormik } from 'formik';
import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { MultiSelect } from 'primereact/multiselect';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { ProgressBar } from 'primereact/progressbar';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import GetDataOnce from '../dal/GetDataOnce';
import { URL_PREFIX } from '../config/url-prefix';
import { useState } from 'react';
import SendFormData from '../dal/SendFormData';
import { recupIds } from '../config/mainFunctions';


const EnvoiMailWindow = ({header,visibilite,handleOnhide,styleWindow,typeForm,id,currentuser}) => {
  const toast = useRef(null);
  const valeurInitial={ message:'',emails:'',objet:'',pj:''};
  const UlrPieceCourrier=URL_PREFIX+'generic/lister?classe=gec.PieceJointe&'+(typeForm.startsWith("MesArrivee")?"courrierArrivee_id":"courrierDepart_id")+'='+id
  const [pjs,setPjs]=useState([]);
  const [selectedPj, setSelectedPj] = useState(null);
  const [loading, setLoading] = useState(false);

    const formik = useFormik({
      initialValues: valeurInitial ,
      validate: (data) => {
          let errors = {};
          if (!data.emails) {
            errors.emails = 'Vous devez ajouter au moins un destinataire.';
          } 
          if (!data.objet) {
            errors.objet = "Vous devez spécifier l'objet du mail.";
          } 
          
          return errors;
      },
      onSubmit: (data) => {
        setLoading(true);
        var formData = new FormData();
        formData.append("emails",data.emails);
        formData.append("objet",data.objet);
        formData.append("message",data.message);
        formData.append("utilisateurId",currentuser.id);
        formData.append("typeCourrier",(typeForm.startsWith("MesArrivee")?"CourrierArrivee":"CourrierDepart"));
        formData.append("idCourrier",id);
        formData.append("idsPiecesJointes",recupIds(selectedPj));
        
        let url=URL_PREFIX+'gec/envoyerCourrierParMail';
        //envoi base de donnee
        SendFormData(url,formData).then((r)=>{
          if(r.success)
            {toast.current.show({severity:'success', summary: 'Success', detail:'Envoi effectué avec succès', life: 2000});
            formik.resetForm();
            setSelectedPj(null);
          }
          else
            toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'envoi !', life: 2000});          
          setLoading(false)
          }
          )
        
      }
  });
  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };
 
 
  useEffect (()=>{
    GetDataOnce(UlrPieceCourrier).then((rP)=>{
      setPjs(rP.data)
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);
 
 const handleChange=(e,editor)=>{
  const data=editor.getData();
  formik.setFieldValue('message',data);
 }
 


    return ( 
      <div> 
        <Dialog header={header} visible={visibilite} style={styleWindow} 
          onHide={handleOnhide} position="top"  modal  >
          <Toast ref={toast} />
          <form onSubmit={formik.handleSubmit}  className="p-fluid">
            {loading&&<ProgressBar mode="indeterminate" style={{ height: '6px' }}></ProgressBar>}
            <div className="field">
              <label className='LabelDeTitre'>Destinataires</label>
              <InputText id="emails" name="emails" value={formik.values.emails} onChange={formik.handleChange} />
              {getFormErrorMessage('emails')}
            </div>
            <div className="field">
              <label className='LabelDeTitre'>Objet</label>
              <InputText id="objet" name="objet" value={formik.values.objet} onChange={formik.handleChange} />
              {getFormErrorMessage('objet')}
            </div>
            <div className="field">
              <label className='LabelDeTitre'>Pièces</label>
              <MultiSelect value={selectedPj} options={pjs} onChange={(e) => setSelectedPj(e.value)} 
              optionLabel="libelle" placeholder="Sélectionner une pièce-jointe" display="chip" />
              {getFormErrorMessage('pj')}
            </div>
            <div className="field">
              <span className="p-float-label" style={{overflow:'auto',height:"23vh",width:'100%'}}>
                <CKEditor id='message' name='message'  editor={ClassicEditor} data={formik.values.message} 
                onChange={handleChange}  style={{width:'80%'}}/>
              </span>
            </div>
            <center>
            <div style={{width:'100%',float:"left"}}> 
              <Button type="submit" label="Envoyer" style={{width:'150px',backgroundColor:"#AD522D",color:"#FFFFFF",fontWeight:"bold"}} />
             
            </div>
            </center>
          </form>
        </Dialog>
      </div>
        
     );
}
 
export default EnvoiMailWindow;
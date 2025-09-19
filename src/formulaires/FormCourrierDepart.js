import React, { useRef,useState,useEffect } from 'react';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { Badge } from 'primereact/badge';
import { Checkbox } from 'primereact/checkbox';
import { InputText } from 'primereact/inputtext';
import { useFormik } from 'formik';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import {localDate} from '../config/localDate';
import { addLocale,locale } from 'primereact/api';
import { URL_PREFIX } from '../config/url-prefix';
import GetDataOnce from "../dal/GetDataOnce";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { classNames } from 'primereact/utils';
import SendFormData from '../dal/SendFormData';
import {  TransformDate } from '../config/mainFunctions';
import GetFileData from '../dal/GetFileData';
import { FileUpload } from 'primereact/fileupload';
import ChangementConteneurWindow from '../dialogs/ChangementConteneurWindow';
import AffichagePiecesJointeWindow from '../dialogs/AffichagePiecesJointeWindow';
addLocale('fr', localDate);
locale('fr');



const FormCourrierDepart = ({header, visibilite,  handleOnhide, 
  id, currentuser, modeFormulaire, typeCourrier_id}) => {



  const toast = useRef(null);
  const [idCourrier,setIdCourrier]=useState(id);
  const typeForm="MesDepart";
  const UrlCourrier=URL_PREFIX+'generic/lister?classe=gec.CourrierDepart&id='+idCourrier;
  const urlAffichagePiece=URL_PREFIX+'generic/lister?vue=vue_gec_piece_jointe&courrierDepart_id='+idCourrier+'&lastRecords=100&start=0';
  const UrlPoste=URL_PREFIX+'generic/lister?classe=gec.PosteEnregistrement';
  const UrlCourrierArrivee=URL_PREFIX+'generic/lister?classe=gec.CourrierArrivee';
  const UrlsousType=URL_PREFIX+'generic/lister?classe=gec.SousTypeCourrierDepart&feuille=1&typeCourrierDepart_id='+typeCourrier_id;
  const UrlExpediteur=URL_PREFIX+'generic/lister?classe=generic.Parametre&code=P13';
  const statutCourrier=(currentuser.droits.includes('ECRD1')||currentuser.droits.includes('ECRD2'))?"VALIDE":"PROJET";
  const valeurInitial={id:-1,poste:null,objet:'',sousType:null,destinataire:null,dateCourrier:null,
   nombrePiecesJointes:0,ouvrablePar:false,physique:true,observation:" ",courrierArrivee:null,statut:statutCourrier};
  const [posteData, setPosteData] = useState([]);
  const [modeInfos, setModeInfos] = useState(modeFormulaire);
  const [destinataireData, setdestinataireData] = useState([]);
  const [sousTypeData, setsousTypeData] = useState([]);
  const [courrierArriveeData, setCourrierArriveeData] = useState([]);
  const [valeur,setValeur]=useState(null);
  const [visibleChangementConteneurWindow,setVisibleChangementConteneurWindow]=useState(false);
  const [visibleAffichagePieceJointeWindow,setVisibleAffichagePieceJointeWindow]=useState(false);
  /* const items = [{label: 'Information générales'},{label: 'Documents'},{label: 'Destinataires' }]; */

  const [totalPJ,setTotalPJ]=useState(0);
  
  const formik = useFormik({
    initialValues:valeurInitial ,
    validate: (data) => {
      let errors = {};
      if (!data.destinataire) {
        errors.destinataire = 'Le destinataire est requis.';
      }
      
      if (!data.objet) {
        errors.objet = 'L\'objet est requis.';
      }
      if (!data.dateCourrier) {
        errors.dateCourrier = 'La date du courrier est requise.';
      }
      if (!data.sousType) {
        errors.sousType = 'La nature du courrier est requise.';
      }
     
      return errors;
    },
    onSubmit: (data) => {
      
      var formData = new FormData();
      let url=URL_PREFIX+'gec/enregistrerCourrierDepart';

      if(modeInfos==="U"){ //en cas de modification
        url=URL_PREFIX+'gec/modifierCourrierDepart';
        formData.append("id", data.id);
      }
      else if(modeInfos==="D")
        formData.append("id", -1);

      formData.append("classe","gec.CourrierDepart");
      formData.append("utilisateur_id", currentuser.id);
      formData.append("lastUserId",currentuser.id);

      formData.append("typeCourrierDepart_id", typeCourrier_id);  
      formData.append("posteEnregistrement_id", data.poste.id); 
     /*  formData.append("ouvrablePar", data.ouvrablePar); */
      formData.append("physique", data.physique);
      formData.append("sousTypeCourrierDepart_id", data.sousType.id);
      if(data.courrierArrivee)
        formData.append("courrierArrivee_id", data.courrierArrivee.id);
      if(data.destinataire.valeur)
        formData.append("destinataire", data.destinataire.valeur);
      else
        formData.append("destinataire", data.destinataire);
      
      formData.append("objet", data.objet);
      formData.append("dateCourrier", data.dateCourrier.toLocaleDateString());
      formData.append("observation", data.observation); 
      formData.append("nombrePages", 1);

      formData.append("statut", data.statut); 

      SendFormData(url,formData).then((r)=>{
        if(r.success){
          
          if(modeInfos==="N"||modeInfos==="D"){
            setIdCourrier(r.data.id);
            toast.current.show({severity:'success', summary: 'Success', 
            sticky: true,
            content: (
            <div className="flex flex-column align-items-center" style={{ flex: '1' }}>
              <div className="text-center">
              ENREGISTREMENT REUSSI. LE NUMERO DE REFERENCE DU COURRIER EST : 
              </div>
              <div className="text-center"  style={{ color:"red",fontSize:"40px",fontWeight:"bold"}}>
                {r.data.reference} 
              </div>
            </div>
            ) });
            
            setModeInfos("U");
          }
          else{
          toast.current.show({severity:'success', summary: 'Success',  life: 2000, detail: "Modification effectuée avec succès" });
          }
        }
        else
          toast.current.show({severity:'error', summary: 'Echec', detail:'Echec d\'enregistrement !', life: 2000});
      }) 
    }
      
    
  });

  const isFormFieldValid = (name) => !!(formik.touched[name] && formik.errors[name]);
  const getFormErrorMessage = (name) => {
      return isFormFieldValid(name) && <small className="p-error">{formik.errors[name]}</small>;
  };


  useEffect (()=>{
    if(modeInfos==="N"||modeInfos==="D"){
      GetFileData(URL_PREFIX+'ged/telechargerLeCourrier?nom=NonEncoreNumerise.pdf').then((r)=>{ 
        setValeur(URL.createObjectURL(r));
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[modeInfos]);



  useEffect (()=>{
   
    GetDataOnce(UrlPoste).then((rPoste)=>{
      setPosteData(rPoste.data);//courrier départ
      formik.setFieldValue('poste',rPoste.data.find((cor)=>(cor.id===currentuser.bureauId)));
      GetDataOnce(UrlsousType).then((rsousType)=>{
        setsousTypeData(rsousType.data);
        GetDataOnce(UrlExpediteur).then((rEx)=>{
          setdestinataireData(JSON.parse(rEx.data[0].valeur.replace(/'/g, '"')).map(x => { return ({ nom: x ,valeur:x}); }));
          GetDataOnce(UrlCourrierArrivee).then((rCa)=>{
            setCourrierArriveeData(rCa.data);
            if(modeInfos==="U"||modeInfos==="D"){
              GetDataOnce(UrlCourrier).then((rCourrier)=>{
                formik.setValues(rCourrier.data[0]);
                if(modeInfos==="U"){
                  ouvrirFichier(rCourrier.data[0]);
                  formik.setFieldValue('destinataire',rCourrier.data[0].destinataire);
                  GetDataOnce(urlAffichagePiece).then((rPi)=>{
                    setTotalPJ(rPi.total)
                  });
                }else if(modeInfos==="D"){
                  formik.setFieldValue('destinataire',null);
                }
                formik.setFieldValue('priorite',{valeur:rCourrier.data[0].priorite});
                formik.setFieldValue('dateCourrier',new Date(TransformDate(rCourrier.data[0].dateCourrier)));
                formik.setFieldValue('dateReception',new Date(TransformDate(rCourrier.data[0].dateReception)));
                formik.setFieldValue('sousType',rsousType.data.find((cor)=>(cor.id===rCourrier.data[0].sousTypeCourrierDepart_id)));
                formik.setFieldValue('poste',rPoste.data.find((cor)=>(cor.id===rCourrier.data[0].posteEnregistrement_id)));
                /* formik.setFieldValue('ouvrablePar',!!rCourrier.data[0].ouvrablePar); */
                formik.setFieldValue('physique',!!rCourrier.data[0].physique);
               
              });
            }
          });
        });
      });
    });
    // eslint-disable-next-line
  },[modeInfos,UrlsousType,UrlCourrier,UrlExpediteur]);



  const onSousTypeChange=(e)=>{
    formik.setFieldValue('sousType',e.value);
  };
 
 const ouvrirFichier=(Courrier)=>{
  try {
    GetFileData(URL_PREFIX+'ged/telechargerLeCourrier?nom='+Courrier.url+".pdf&"+
    "id="+Courrier.id+"&classe=gec.CourrierDepart&lastUserId="+currentuser.id).then((r)=>{ 
    setValeur(URL.createObjectURL(r));
    });
  }
  catch(err) {
    console.log(err.message) ;
  }
 };
 
  const handleChange=(e,editor)=>{
    const data=editor.getData();
    formik.setFieldValue('observation',data);
   };
   
  const handleRanger=()=>{
    setVisibleChangementConteneurWindow(true);
   };

   const handleAjoutPiece=()=>{
    setVisibleAffichagePieceJointeWindow(true);
   };

   const onUpload = (e) => {
    var formData = new FormData();
    for (let i = 0; i < e.files.length; i++) {
      formData.append("fichiers[]", e.files[i]);
    }
    let url=URL_PREFIX+'ged/ajouterCourrierNumerique';
    formData.append("urlCourrier",formik.values.url+".pdf");
    formData.append("repertoireCourrier",formik.values.url.split("/")[0]);
    
    //envoi base de donnee
    SendFormData(url,formData).then((r)=>{
        if(r.success)
        {
          ouvrirFichier(formik.values);
        }
      }) 
  };

  const generer_reference=()=>{
    var formData = new FormData();
    let url=URL_PREFIX+'gec/genererReferenceDepart';
    formData.append("codeSousType",formik.values.sousType.code);
    formData.append("courrier_id",idCourrier);
    formData.append("sousType_id",formik.values.sousType.id);
    //envoi base de donnee
    SendFormData(url,formData).then((r)=>{
      if(r.success){
        toast.current.show({severity:'success', summary: 'Success', 
          sticky: true,
          content: (
          <div className="flex flex-column align-items-center" style={{ flex: '1' }}>
            <div className="text-center">
            GENERATION REUSSI. LE NUMERO DE REFERENCE DU COURRIER EST : 
            </div>
            <div className="text-center"  style={{ color:"red",fontSize:"40px",fontWeight:"bold"}}>
              {r.data.reference} 
            </div>
          </div>
          ) });
          formik.setFieldValue('statut',r.data.statut);
          formik.setFieldValue('reference',r.data.reference);
      }
      else
        toast.current.show({severity:'error', summary: 'Echec', detail:'Génération échouée !', life: 2000});
      }) 
   };

  const handleOnhideChangementConteneur=()=>{
    setVisibleChangementConteneurWindow(false);
  };
  const handleOnhidePieceJointe=()=>{
    setVisibleAffichagePieceJointeWindow(false);
  };
  
  const headerElement = (
    <div >
        {formik.values.statut && formik.values.statut!=="PROJET"&&<span style={{ float:"left",fontSize:"20px",marginLeft:'5px'}}>{header}</span>}

        {(currentuser.droits.includes('F38')&& formik.values.statut && formik.values.statut==="PROJET")&&
        <Button onClick={generer_reference} label={"Générer Réf. Pour : "+formik.values.reference} icon="pi pi-spin pi-box"
        style={{width:'350px', float:"left",fontSize:"16px",
        marginLeft:'5px',backgroundColor:"#AD522D",fontFamily:"Courrier New",color:"#FFFFFF",fontWeight:"bold"}}/>}


        {modeInfos==="U"&&
         <div >
            {currentuser.droits.includes('F31')&&<Button onClick={handleRanger} label="RANGER" icon="pi pi-bars"
            style={{width:'130px', float:"right",fontSize:"16px",
             marginRight:'10px',backgroundColor:"#AD522D",fontFamily:"Courrier New",color:"#FFFFFF",fontWeight:"bold"}}/> }

            <Button onClick={handleAjoutPiece}   label="PJ" icon="pi pi-paperclip" style={{width:'90px', float:"right",fontSize:"16px",
              marginRight:'20px',backgroundColor:"#AD522D",fontFamily:"Courrier New",color:"#FFFFFF",fontWeight:"bold"}}>
              <Badge  value={totalPJ} severity="info"></Badge>
            </Button>

            {currentuser.droits.includes('F38')&&<FileUpload   style={{width:'340px', float:"right",fontSize:"13px",marginRight:'10px'}}  
              mode="basic" name="fichiers[]"  accept=".pdf"  
              customUpload uploadHandler={onUpload}  chooseLabel="IMPORTER LE FICHIER DU COURRIER" />}

         </div>
        
        }
        
    </div>
  );


  return (
    <div>
      <Dialog header={headerElement} visible={visibilite} style={{ width: '95%',height:'100%'}} 
        onHide={handleOnhide} position="top-center" modal  contentStyle={{ height: '100%' }}>
        <Toast ref={toast}  position="top-center" style={{width:"60%",fontSize:"20px"}}/>

        {visibleAffichagePieceJointeWindow&&<AffichagePiecesJointeWindow header={"Pièces du Courrier"}  visibilite={visibleAffichagePieceJointeWindow} 
           handleOnhide={handleOnhidePieceJointe} urlPieces={urlAffichagePiece} currentuser={currentuser} 
           classe={((typeForm.startsWith("MesArrivee"))?"gec.CourrierArrivee":"gec.CourrierDepart")} item={formik.values}/>}

        {visibleChangementConteneurWindow&&<ChangementConteneurWindow documentids={idCourrier} currentuser={currentuser}
          handleOnhideChangementConteneur={handleOnhideChangementConteneur} visibilite={visibleChangementConteneurWindow} typeForm={typeForm}/>}
     
        <form onSubmit={formik.handleSubmit} id='form'  className="p-fluid"  style={{height:"100%"}}>
          <div className="courrier-left" >
            <div style={{width:'100%',overflow:'auto', height:'95%'}}>
              <div  className="field" style={{width:'100%',float:'left'}}>
                <label className='LabelDeTitre'>Poste Enrégistrement *</label>
                <Dropdown id='poste' name="poste" value={formik.values.poste}
                  placeholder="Choisir le Poste Enregistrement"  options={posteData} autoFocus style={{width:'80%',height:"32px",borderTop:"none",borderLeft:"none"}}
                  onChange={(e)=>( formik.setFieldValue('poste',e.value))} optionLabel="libelle" filter showClear filterBy="libelle" />
                {getFormErrorMessage('poste')}
              </div>
              
              <div style={{ width:'100%',float:'left', marginBottom:'10px'}}>
                {/* <div style={{width:'100%',float:'left',marginRight:'5px',marginBottom:'10px'}}>
                  <label className='LabelDeTitre'>Ouvrable par Moi Seul ?</label>
                  <Checkbox inputId="ouvrablePar" name="ouvrablePar"  checked={formik.values.ouvrablePar}
                    onChange={(e)=>(formik.setFieldValue("ouvrablePar",e.checked))} style={{marginLeft:"15px"}} />
                </div> */}
                <div style={{width:'100%',float:'left'}}>
                  <label className='LabelDeTitre'>Archivage Physique ?</label>
                  <Checkbox inputId="physique" name="physique" checked={formik.values.physique} 
                    onChange={(e)=>(formik.setFieldValue("physique",e.checked))}  style={{marginLeft:"15px"}}/>
                </div>
              </div>

              <div className="field" style={{width:'100%',float:'left'}}>
                <label className='LabelDeTitre'>Courrier Arrivée Afférent </label>
                <Dropdown id='courrierArrivee' name="courrierArrivee" value={formik.values.courrierArrivee} 
                  placeholder="Choisir un Courrier Arrivée"  options={courrierArriveeData}  style={{width:'80%',height:"32px",borderTop:"none",borderLeft:"none"}}
                  onChange={onSousTypeChange} optionLabel="reference" filter showClear filterBy="reference" />
                  {getFormErrorMessage('courrierArrivee')}
              </div>
              
              <div className="field" style={{width:'100%',float:'left'}}>
                <label className='LabelDeTitre'>Nature du Courrier *</label>
                <Dropdown id='sousType' name="sousType" value={formik.values.sousType} 
                  placeholder="Choisir la Nature du Courrier"  options={sousTypeData}  style={{width:'80%',height:"32px",borderTop:"none",borderLeft:"none"}}
                  onChange={onSousTypeChange} optionLabel="nom" filter showClear filterBy="nom" />
                  {getFormErrorMessage('sousType')}
              </div>

              <div  className="field" style={{width:'100%',float:'left'}}>
                <label className='LabelDeTitre'>Destinataire *</label>
                <Dropdown id='destinataire' name="destinataire" value={formik.values.destinataire} editable
                  placeholder="Choisir le Destinataire"  options={destinataireData} style={{width:'80%',height:"32px",borderTop:"none",borderLeft:"none"}}
                  onChange={(e)=>( formik.setFieldValue('destinataire',e.value))} optionLabel="nom" filter showClear filterBy="nom" />
                {getFormErrorMessage('destinataire')}
              </div>

              <div  className="field" style={{width:'100%',float:'left'}}>
                <label className='LabelDeTitre' style={{width:'100%',float:'left'}}>Objet *</label>
                <InputText id="objet" name="objet" value={formik.values.objet} onChange={formik.handleChange}  
                  className={classNames({ 'p-invalid': isFormFieldValid('objet') })} style={{height:"30px",width:'80%'}}/>
                  <label htmlFor="objet" className={classNames({ 'p-error': isFormFieldValid('objet') })}></label>
                  {getFormErrorMessage('objet')}
              </div>

              <div  className="field" style={{width:'48%',float:'left',marginRight:'10px'}}>
                <label className='LabelDeTitre'>Date courrier *</label>
                <Calendar className='calendar' id="dateCourrier" value={formik.values.dateCourrier} 
                  onChange={(e)=>(formik.setFieldValue("dateCourrier",e.value))} dateFormat="dd/mm/yy" showIcon showButtonBar/>
                  {getFormErrorMessage('dateCourrier')}
              </div>

              <div className="field" style={{width:'100%'}}>
                <label className='LabelDeTitre'>Observations / Contenu</label>
                <span className="p-float-label" style={{overflow:'auto',height:'150px',width:'100%'}}>
                  <CKEditor  id='observation' name='observation'  editor={ClassicEditor} data={formik.values.observation===null?" ":formik.values.observation} 
                  onChange={handleChange}   />
                </span>
              </div>
              
            </div>
            <div style={{width:'100%'}}>
              
              <Button type='submit' label="Enregistrer" style={{width:'150px',float:"right",height:"30px",backgroundColor:"#AD522D",color:"#FFFFFF",fontWeight:"bold"}} />
            </div>
          </div>

          <div className='courrier-right' style={{height:"100%"}}>
            <embed src={valeur + "#toolbar=0#view=fitH"} type="application/pdf" style={{width:'100%',height:"100%"}} />
          </div>
        </form>
      </Dialog>
      
    </div>
  );
}
 
export default FormCourrierDepart;
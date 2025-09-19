import React, { useState,useEffect } from 'react';
import { Chart } from 'primereact/chart';
import { Button } from 'primereact/button';
import GetDataOnce from '../../dal/GetDataOnce';
import { URL_PREFIX } from '../../config/url-prefix';
import AffichageCourrierWindow from '../../dialogs/AffichageCourrierWindow';
import FormCourrierDepart from '../../formulaires/FormCourrierDepart';
import AffichageWindow from '../../dialogs/AffichageWindow';
import GenericWindow from '../../dialogs/GenericWindow';
import ImporterFichierWindow from '../../dialogs/ImporterFichierWindow';



const CourriersDepart = ({currentuser,handleStat}) => {
  

  const UrlStat=URL_PREFIX+"generic/lister?vue=vue_gec_stat_courrier_depart";
  const LaClasse="liste_CourrierDepart";
  const [chartData, setChartData] = useState({});
  const [lightOptions] = useState({ plugins: {title: {display: false}, legend: {display: false} }});

  var typeCourrierDepart_id =3;
  const [typeCourrier_id,setTypeCourrier_id]=useState(typeCourrierDepart_id);
  const UrlCourrierDepart=URL_PREFIX+'generic/lister?classe=gec.CourrierDepart&lastRecords=10000000&start=0&lesConcernes=navrcf-'+currentuser.id+'-';
  const [urlAffichage,setUrlAffichage]=useState('');
  const [visibleCourrierForm,setVisibleCourrierForm]=useState(false);
  const [titreFenetre,setTitreFenetre]=useState("");
  const [modeFormulaire,setModeFormulaire]=useState("N");
  const [typeForm,setTypeForm]=useState("DepartExterne");
  const [courrierDepartData, setCourrierDepartData] = useState([]);
  const [visibleAffichageCourrierWindow,setVisibleAffichageCourrierWindow]=useState(false);
  const [visibleAffichageWindow,setVisibleAffichageWindow]=useState(false);
  const [visibleGenericWindow,setVisibleGenericWindow]=useState(false);
  const [typeAffichage,setTypeAffichage]=useState("");
  const [visibleImporterFichierWindow,setVisibleImporterFichierWindow]=useState(false);


  const champfilterglobalDepart=['cloture','reference', 'objet','dateCourrier','destinataire'];
  const [colonnesDepart]=useState([{field: 'id', header: 'ID',style:{minWidth:'1%'}},
  {field: 'reference', header: 'N° référence',style:{minWidth:'22%'}},
  {field: 'dateCourrier', header: 'Date courrier',style:{minWidth:'15%'}},
  {field: 'destinataire', header: 'Destinataire',style:{minWidth:'20%'}},
  {field: 'objet', header: 'Objet',style:{minWidth:'24%'}}, 
  {field: 'cloture', header: 'Cloturé',style:{minWidth:'10%'}},
  ]);


  
 
  useEffect(() => {
    GetDataOnce(UrlStat).then((r)=>{
        let  leslabels=[];
        let datas=[];
        let backColors=[];
        for(var lab in r.data)
        {
            leslabels.push(r.data[lab].code);
            datas.push(r.data[lab].total);
            backColors.push('#'+Math.floor(Math.random()*16777215).toString(16));
        } 
        setChartData({labels:leslabels,datasets:[{data:datas,
            backgroundColor:backColors,}]})
      }
    );

  }, [UrlStat]);
  
  const handleOnhideCourrier=()=>{
    setVisibleCourrierForm(false);
    handleStat();
  };

  const handleOnhideAffichageCourrierWindow=()=>{
    setVisibleAffichageCourrierWindow(false);
  };
  const handleOnhideGenericWindow=()=>{
    setVisibleGenericWindow(false);
  };
  

 
  
  const handleDepartExterneOnclick=()=>{
    typeCourrierDepart_id=3;
    GetDataOnce(UrlCourrierDepart+'&typeCourrierDepart_id='+typeCourrierDepart_id).then((rCa)=>{setCourrierDepartData(rCa.data);});
    setTypeForm('MesDepartExterne');
    setTitreFenetre("COURRIERS DEPART EXTERNES ME CONCENANT");
    setVisibleAffichageCourrierWindow(true);
  };

  const handleDepartInterneOnclick=()=>{
    typeCourrierDepart_id=2;
    GetDataOnce(UrlCourrierDepart+'&typeCourrierDepart_id='+typeCourrierDepart_id).then((rCa)=>{setCourrierDepartData(rCa.data);});
    setTypeForm('MesDepartInterne');
    setTitreFenetre("COURRIERS DEPART INTERNES ME CONCENANT");
    setVisibleAffichageCourrierWindow(true);
  };

  const handleRechargement=(typeCourrier_id)=>{
    
    GetDataOnce(UrlCourrierDepart+'&typeCourrierDepart_id='+typeCourrier_id).then((rCa)=>{setCourrierDepartData(rCa.data);});
  };


 

  const handleNewCourrierDepartExterneOnclick=()=>{
    typeCourrierDepart_id=3;
    setTypeCourrier_id(typeCourrierDepart_id);
    setModeFormulaire("N");
    setTitreFenetre('Enregistrement d\'un Courrier Départ Externe');
    setVisibleCourrierForm(true);
  };

  const handleNewCourrierDepartInterneOnclick=()=>{
    typeCourrierDepart_id=2;
    setTypeCourrier_id(typeCourrierDepart_id);
    setModeFormulaire("N");
    setTitreFenetre('Enregistrement d\'un Courrier Départ Interne');
    setVisibleCourrierForm(true);
  };

  const handleLotOnclick=()=>{
    setVisibleImporterFichierWindow(true);
    setTitreFenetre("IMPORTER UN LOT DE COURRIERS DEPART");
  };

  const handleClasseurOnclick=()=>{
    setUrlAffichage(URL_PREFIX+"gec/getConteneursBureau?type=Classeur&idBureau="+currentuser.bureauId+"&natureContenu=Courriers");
    setTypeAffichage("Classeur");
    setTitreFenetre('LES CLASSEURS SE TROUVANT DANS MON BUREAU');
    setVisibleAffichageWindow(true);
  };

  const handleConfidentielOnclick=()=>{
    GetDataOnce(URL_PREFIX+"gec/getCourrierConfidentiel?classe=gec.CourrierDepart&idUtilisateur="+currentuser.id).then((rCa)=>{setCourrierDepartData(rCa.data);});
    setTitreFenetre("LISTE DE MES COURRIERS CONFIDENTIELS");
    setTypeForm('MesDepartConfidentiel');
    setVisibleAffichageCourrierWindow(true);
  };

  const handleClickListeCourrier=()=>{
    setVisibleGenericWindow(true);
    setModeFormulaire("N");
    setTitreFenetre("LISTER LES COURRIERS ENREGISTRES ");
  };

  const handleOnhideAffichageWindow=()=>{
    setVisibleAffichageWindow(false);
  };
  
  const handleOnhideImporterFichierWindow=()=>{
    setVisibleImporterFichierWindow(false);
  };



  
  
    return (
      <div>

        {visibleImporterFichierWindow&&<ImporterFichierWindow id={-1} header={titreFenetre} handleOnhide={handleOnhideImporterFichierWindow} visibilite={visibleImporterFichierWindow} 
          classe={"importLot"} currentuser={currentuser} typeFichier=".pdf"/>}

        {visibleAffichageWindow&&<AffichageWindow urlAffichage={urlAffichage} typeAffichage={typeAffichage} header={titreFenetre} 
        visibilite={visibleAffichageWindow} handleOnhide={handleOnhideAffichageWindow} currentuser={currentuser} styleWindow={{ width: '70%',height:'80%'}}/>}

        <GenericWindow  header={titreFenetre} visibilite={visibleGenericWindow}  id={-1} modeFormulaire={modeFormulaire}
          handleOnhide={handleOnhideGenericWindow} typeform={LaClasse}  currentuser={currentuser} styleWindow={{ width: '450px'}}/>

        {visibleCourrierForm&&<FormCourrierDepart  header={titreFenetre} visibilite={visibleCourrierForm}  handleOnhide={handleOnhideCourrier} 
        id={-1}  currentuser={currentuser} modeFormulaire={modeFormulaire}  typeCourrier_id={typeCourrier_id} />}
        
      
        {visibleAffichageCourrierWindow&&<AffichageCourrierWindow handleOnhide={handleOnhideAffichageCourrierWindow} header={titreFenetre}
        visibilite={visibleAffichageCourrierWindow} currentuser={currentuser} 
        data={courrierDepartData} colonnes={colonnesDepart} typeForm={typeForm} 
        champfilterglobal={champfilterglobalDepart}  handleRechargement={handleRechargement} handleStat={handleStat} LetypeCourrier_id={typeCourrier_id}/>}

        <div style={{width:'100%',marginTop:'30px'}}>
          <div style={{ width: '95%', marginLeft:'auto',marginRight:'auto' }}>
            <div className='btn-courrier'>
              <div className='titre-btn-courrier' onClick={()=>handleDepartExterneOnclick()}>
                  COURRIER <br/> DEPART EXTERNE
              </div>
              <div style={{float:'left',width:'100%',fontSize:'18px'}}>
                <Button  style={{width:'100%',height:'6vh', fontSize:'20px',fontWeight:'bold',fontFamily:'Courier New'}}
                type="button"  onClick={handleNewCourrierDepartExterneOnclick} label="NOUVEL ENREGISTREMENT"/>
              </div>
            </div>
            
            <div className='btn-courrier' style={{float:'right'}}>
              <div className='titre-btn-courrier' onClick={()=>handleDepartInterneOnclick()}>
                  COURRIER <br/> DEPART INTERNE
              </div>
              <div style={{float:'left',width:'100%', fontSize:'18px'}}>
                <Button  style={{width:'100%',height:'6vh', fontSize:'20px',fontWeight:'bold',fontFamily:'Courier New'}}
                type="button"  onClick={handleNewCourrierDepartInterneOnclick} label="NOUVEL ENREGISTREMENT"/>
              </div>
            </div>
          </div>

        </div>
        
        <div  style={{ width:'100%',float:"left",height:'50px', marginLeft:'auto',marginRight:'auto'}}> 
          {currentuser.droits.includes('F20')&&<div className='lot-couurier'  onClick={()=>handleLotOnclick()} >
             IMPORT PAR LOT
          </div>
          }
          {currentuser.droits.includes('F31')&&<div className='classeur'  onClick={()=>handleClasseurOnclick()} >
             LES CLASSEURS
          </div>
          }
          {/* <div className='confidentiel'  onClick={()=>handleConfidentielOnclick()} >
             CONFIDENTIELS
          </div> */}
          {currentuser.droits.includes('F32')&&<div className='liste-courrier'  onClick={()=>handleClickListeCourrier()} >
             LISTE COURRIERS
          </div>
          }
        </div>
        <div  style={{ width:'100%',height:'90px',clear:'both', marginLeft:'auto',marginRight:'auto'}}> </div>
        <div  style={{width:'60%'}}>
          <Chart type="bar" data={chartData} options={lightOptions} style={{width:'100%'}} />
        </div>
        
      </div>
      
    );
}
 
export default CourriersDepart;
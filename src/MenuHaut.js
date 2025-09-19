import { useState,useEffect,useRef } from "react";
import {useNavigate} from 'react-router-dom';
import { Toast } from 'primereact/toast';
import { Tooltip } from 'primereact/tooltip';
import { confirmDialog } from './config/mainFunctions';
import { Button,SplitButton as KsplitButton } from "@progress/kendo-react-buttons";
import { Badge } from 'primereact/badge';
import { AppBar,AppBarSection,AppBarSpacer} from "@progress/kendo-react-layout";
import GetDataOnce from "./dal/GetDataOnce";
import GenericWindow from "./dialogs/GenericWindow";
import { URL_PREFIX } from "./config/url-prefix";
import {MenuHaut as MenuHautFr, MenuGauche as MenuGaucheFr} from "./config/langue/fr";
import SendFormData from "./dal/SendFormData";
import AffichageCourrierWindow from "./dialogs/AffichageCourrierWindow";
import PlanClassement from "./pages/ged/PlanClassement";
import AffichageWindow from "./dialogs/AffichageWindow";




const MenuHaut = ({user,handleMenuGaucheLang,statistiques,handleStat}) => {
  const navigate=useNavigate();
  const toast = useRef(null);
  const toastCF = useRef(null);
  
  const UrlCourrierArriveeInstance=URL_PREFIX+'gec/getMesCourriers?classe=gec.CourrierArrivee&idUtilisateur='+user.id+'&start=0&limit=1000000';
  const UrlCourrierDepartInstance=URL_PREFIX+'gec/getMesCourriers?classe=gec.CourrierDepart&idUtilisateur='+user.id+'&start=0&limit=1000000';
  const UrlSuiviArrivee=URL_PREFIX+'generic/lister?vue=vue_gec_suivi_courrier_arrivee&start=0&limit=100000';
  const UrlSuiviDepart=URL_PREFIX+'generic/lister?vue=vue_gec_suivi_courrier_depart&start=0&limit=100000';
  const UrlDemandes=URL_PREFIX+'generic/lister?vue=vue_ged_demande&requerant_id='+user.id;
  const [visibleGenericWindow,setVisibleGenericWindow]=useState(false);
  const [visibleAffichageCourrierWindow,setVisibleAffichageCourrierWindow]=useState(false);
  const [visibleAffichageWindow,setVisibleAffichageWindow]=useState(false);
  const [visiblePlanWindow,setVisiblePlanWindow]=useState(false);
  const [typeForm,setTypeForm]=useState("ArriveeInstance");
  const [titreFenetre,setTitreFenetre]=useState("");
  const [expediteurWith,setExpediteurWith]=useState({minWidth:'18%'});
  const [destinataireWith,setDestinataireWith]=useState({minWidth:'20%'});
  const [courrierData, setCourrierData] = useState([]);
  const menuValues=MenuHautFr;

  const items = [
    {text: menuValues.deconnexion,icon: 'k-icon k-font-icon k-i-rotate-left'},
    {text: "Mes Demandes Archives",icon: 'k-icon k-i-information'},
    {text: menuValues.changerMDP,icon: 'k-icon k-font-icon k-i-edit'},
    {text: "Télécharger Utilitaire de Notification",icon: 'k-icon k-font-icon k-i-download'},
    ]

    const champfilterglobalArrivee=['expire','reference', 'objet','dateCourrier','expediteur', 'dateEcheance'];
    const colonnesArrivee=[{field: 'id', header: 'ID',style:{minWidth:'1%'}},
    /* {field: 'etat', header: 'Etat',style:{minWidth:'4%'}}, */
    {field: 'reference', header: 'Référence',style:{minWidth:'12%'}},
    {field: 'dateCourrier', header: 'Date courrier',style:{minWidth:'15%'}},
    {field: 'expediteur', header: 'Expéditeur',style:expediteurWith},
    {field: 'objet', header: 'Objet',style:{minWidth:'26%'}},
    {field: 'dateEcheance', header: 'Echéance',style:{minWidth:'10%'}},
    {field: 'expire', header: 'Expire Dans',style:{minWidth:'13%'}}
    ];

    const champfilterglobalDepart=['expire','reference', 'objet','dateCourrier','destinataire', 'dateEcheance'];
    const colonnesDepart=[{field: 'id', header: 'ID',style:{minWidth:'1%'}},
    {field: 'reference', header: 'N° référence',style:{minWidth:'21%'}},
    {field: 'dateCourrier', header: 'Date courrier',style:{minWidth:'10%'}},
    {field: 'destinataire', header: 'Destinataire',style:destinataireWith},
    {field: 'objet', header: 'Objet',style:{minWidth:'20%'}},
    {field: 'dateEcheance', header: 'Echéance',style:{minWidth:'10%'}},
    {field: 'expire', header: 'Expire Dans',style:{minWidth:'13%'}},
    ];

 
 

  useEffect (()=>{
    handleMenuGaucheLang(MenuGaucheFr);
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[typeForm]);


  

 
 

  const handleOnhideGenericWindow=()=>{
    setVisibleGenericWindow(false);
  };
  const handleClickTb=(e)=>{
    navigate('/home',{state:{page:"TableauDeBord"}});
  };

  const handleOnclickArchive=()=>{
    navigate('/Home',{state:{page:"Archives",user:user}});
  };

  const handleClickPlanDeClassement=(e)=>{
   setVisiblePlanWindow(true);
  };


  const handleOnclickCourrierArrivee=()=>{
    navigate('/Home',{state:{page:"CourrierArrivee",user:user}});
  };

  const handleOnclickCourrierDepart=()=>{
    navigate('/Home',{state:{page:"CourrierDepart",user:user}});
  };
  
  const handleClickCourrierArriveeInstance=()=>{
    setCourrierData([]);
    GetDataOnce(UrlCourrierArriveeInstance).then((rCa)=>{setCourrierData(rCa.data);});
    setExpediteurWith ({minWidth:'30%'});
    setTypeForm('MesArriveeInstance');
    setTitreFenetre("COURRIERS ARRIVEE EN INSTANCE CHEZ MOI");
    setVisibleAffichageCourrierWindow(true);
  };

  const handleClickCourrierDepartInstance=()=>{
    setCourrierData([]);
    GetDataOnce(UrlCourrierDepartInstance).then((rCa)=>{setCourrierData(rCa.data);});
    setDestinataireWith({minWidth:'30%'});
    setTypeForm('MesDepartInstance');
    setTitreFenetre("COURRIERS DEPART EN INSTANCE CHEZ MOI");
    setVisibleAffichageCourrierWindow(true);
  };
  
  const handleClickSuiviArrivee=()=>{
    setCourrierData([]);
    GetDataOnce(UrlSuiviArrivee).then((rCa)=>{setCourrierData(rCa.data);});
    setExpediteurWith ({minWidth:'18%'});
    setTypeForm('MesArriveeSuivi');
    setTitreFenetre("SUIVI COURRIERS ARRIVEE");
    setVisibleAffichageCourrierWindow(true);
  };



  const handleClickSuiviDepart=()=>{
    setCourrierData([]);
    GetDataOnce(UrlSuiviDepart).then((rCa)=>{setCourrierData(rCa.data);});
    setDestinataireWith({minWidth:'20%'});
    setTypeForm('MesDepartSuivi');
    setTitreFenetre("SUIVI COURRIERS DEPART");
    setVisibleAffichageCourrierWindow(true);
  };
  
  const handleRechargement=()=>{
    setCourrierData([]);
    if(typeForm==="MesArriveeInstance")
      GetDataOnce(UrlCourrierArriveeInstance).then((rCa)=>{setCourrierData(rCa.data);});
    else if(typeForm==="MesArriveeSuivi")
      GetDataOnce(UrlSuiviArrivee).then((rCa)=>{setCourrierData(rCa.data);});
    else if(typeForm==="MesDepartInstance")
      GetDataOnce(UrlCourrierDepartInstance).then((rCa)=>{setCourrierData(rCa.data);});
    else if(typeForm==="MesDepartSuivi")
      GetDataOnce(UrlSuiviDepart).then((rCa)=>{setCourrierData(rCa.data);});

  };
  
  const handleDomEvent = (e) => {
    switch(e.itemIndex){
     case 0:
      sessionStorage.setItem("user", null);
      navigate('/');
     break;
     case 1:
      setVisibleAffichageWindow(true);
     break;
     case 2:
      setVisibleGenericWindow(true);
     break;
     default:
       break;
    }
   };
  

  const toggleDialog = (choix,typeConfirme) => {
    if(choix==='oui')
    {
      switch(typeConfirme)
      {
        
        case "Invalidation":
        case "Report":
          let urlInvalid=URL_PREFIX+'geb/invaliderBudget';
          if(typeConfirme==="Reporter")
            urlInvalid=URL_PREFIX+'geb/reporterLignesBudgetaires';
          
          var formDataB = new FormData();
          formDataB.append("id", user.budgetId);
          SendFormData(urlInvalid,formDataB).then((r)=>{
            AfficherToast(r,typeConfirme);
          })  ;
            
          break;
        case "Validation":
        case "Cloture":
          let urlValid=URL_PREFIX+'generic/modifier';
          var formData = new FormData();
          formData.append("classe", "geb.Budget");
          formData.append("id", user.budgetId);
          if(typeConfirme==="Valider")
            formData.append("statut", "VALIDE");
          else
            formData.append("statut", "CLOTURE");
          SendFormData(urlValid,formData).then((r)=>{
            AfficherToast(r,typeConfirme);
          })  ;
          break;
        default:
          break;
      }
    }
    toastCF.current.clear();
  };

  
  const AfficherToast=(reponse,typeconfirme)=>{
    if(reponse.success)
      toast.current.show({severity:'success', summary: 'Success', detail:typeconfirme+' effectué(e) avec succès', life: 2000});
    else
      toast.current.show({severity:'error', summary: 'Echec', detail:typeconfirme+' non effectué(e)! '+reponse.success, life: 2000});
  };

  const handleOnhideAffichageCourrierWindow=()=>{
    setVisibleAffichageCourrierWindow(false);
    handleStat();
  };

  const handleOnhidePlanWindow=()=>{
    setVisiblePlanWindow(false);
  };

  const handleOnhideAffichageWindow=()=>{
    setVisibleAffichageWindow(false);
  };




    return ( 
        <div>
          <Toast ref={toastCF} position="top-center" />
          <Toast ref={toast} />

          {visiblePlanWindow&&<PlanClassement  currentuser={user} visibilite={visiblePlanWindow} 
          handleOnhide={handleOnhidePlanWindow}  />}
          
          {visibleGenericWindow&&<GenericWindow  header={menuValues.headerModifierMDP} visibilite={visibleGenericWindow}  id="-1" modeFormulaire="N"
            handleOnhide={handleOnhideGenericWindow} typeform="MotDePasse"  currentuser={user} styleWindow={{ width: '550px'}}/>}

          
          {visibleAffichageCourrierWindow&&<AffichageCourrierWindow handleOnhide={handleOnhideAffichageCourrierWindow} header={titreFenetre}
            visibilite={visibleAffichageCourrierWindow} currentuser={user}  data={courrierData} colonnes={typeForm.startsWith("MesArrivee")?colonnesArrivee:colonnesDepart} typeForm={typeForm} 
            champfilterglobal={typeForm.startsWith("MesArrivee")?champfilterglobalArrivee:champfilterglobalDepart}  handleRechargement={handleRechargement} handleStat={handleStat}/>}
        
        {visibleAffichageWindow&&<AffichageWindow urlAffichage={UrlDemandes} typeAffichage={"demandes"} header={titreFenetre} 
        visibilite={visibleAffichageWindow} handleOnhide={handleOnhideAffichageWindow} currentuser={user} />}
          <AppBar  className="AppBar" >
            
            <AppBarSection className="AppBarSection">
              <Button icon="k-icon k-font-icon k-i-brightness-contrast" onClick={(e) => handleClickTb(e)}> TB</Button>
              <Button icon="k-icon k-font-icon k-i-aggregate-fields" onClick={(e) => handleOnclickArchive(e)}> Documents</Button>
              {/* <Button icon="k-icon k-font-icon k-i-download" onClick={(e) => handleClickTb(e)}> Importation</Button> */}
              <Button icon="k-icon k-font-icon k-i-saturation" onClick={(e) => handleClickPlanDeClassement(e)}> Plan Classement</Button>
            </AppBarSection>

            

            <AppBarSection className="AppBarSection">
              <Button icon="k-icon k-font-icon k-i-email" onClick={(e) => handleOnclickCourrierArrivee(e)}> Courriers-Arrivée</Button>
              <Badge onClick={handleClickCourrierArriveeInstance} style={{cursor: 'pointer'}} value={statistiques.totalMesCourrierArrivees} severity="danger" title="COURRIERS ARRIVEE EN INSTANCE CHEZ MOI"></Badge>
              {user.droits.includes('F22')&&<Button icon="k-icon k-font-icon k-i-notification"  onClick={()=>handleClickSuiviArrivee()} title="SUIVI COURRIER ARRIVEE"></Button>}
            </AppBarSection>

            <AppBarSection className="AppBarSection">
              <Button icon="k-icon k-font-icon k-i-email-box" onClick={(e) => handleOnclickCourrierDepart(e)}> Courriers-Départ</Button>
              <Badge onClick={handleClickCourrierDepartInstance} style={{cursor: 'pointer'}} value={statistiques.totalMesCourrierDeparts} severity="danger" title="COURRIERS DEPART EN INSTANCE CHEZ MOI"></Badge>
              {user.droits.includes('F22')&&<Button icon="k-icon k-font-icon k-i-notification"  onClick={()=>handleClickSuiviDepart()}  title="SUIVI COURRIER DEPART"></Button>}
            </AppBarSection>
            

            
            <AppBarSpacer />
            <AppBarSection className="AppBarSection" >
              <KsplitButton  text={user.nom+' '+user.prenoms} items={items} fillMode={"flat"} 
              onItemClick={(e) => handleDomEvent(e)} style={{fontWeight:"bold", color:"#FFFFFF",fontSize:"10px", fontFamily:"CourierNew"}}/>
            </AppBarSection>
           
        </AppBar>
        </div>
       
      
    );
}
 
export default MenuHaut;
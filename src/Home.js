import { useState,useEffect } from "react";
import { AppBar, Splitter } from "@progress/kendo-react-layout";
import { useLocation  } from "react-router-dom";
import { REFRESH_TIME, URL_PREFIX } from "./config/url-prefix";
import logoFil  from  './img/logo-filigrane-bn.png';
import MenuGauche from "./MenuGauche";
import MenuHaut from "./MenuHaut";
import AideUtilisateurs from "./pages/generic/AideUtilisateurs";
import Utilisateurs from "./pages/generic/Utilisateurs";
import Droits from "./pages/generic/Droits"
import Profils from "./pages/generic/Profils"
import Groupes from "./pages/generic//Groupes"
import Parametre from "./pages/generic//Parametre";
import Sauvegarde from "./pages/generic/Sauvegarde";
import Traces from "./pages/generic/Traces";
import Faqs from "./pages/generic/Faqs";
import Aides from "./pages/generic/Aides";
import TableauDeBord from "./pages/ged/TableauDeBord";
import loading3 from "./img/loading3.gif";
import Employes from "./pages/generic/Employes";
import GetDataOnce from "./dal/GetDataOnce";
import CourrierArrivee from "./pages/gec/CourriersArrivee";
import CourriersDepart from "./pages/gec/CourriersDepart";
import PlanClassement from "./pages/ged/PlanClassement";
import Archives from "./pages/ged/Archives";
import TypeDocument from "./pages/ged/TypeDocument";
import ClasseurIntermediaire from "./pages/gec/ClasseurIntermediaire";
import SousTypeDocument from "./pages/ged/SousTypeDocument";
import TypeCourrierArrivee from "./pages/gec/TypeCourrierArrivee";
import TypeCourrierDepart from "./pages/gec/TypeCourrierDepart";
import SousTypeCourrierArrivee from "./pages/gec/SousTypeCourrierArrivee";
import SousTypeCourrierDepart from "./pages/gec/SousTypeCourrierDepart";
import Etats from "./pages/generic/Etats";
import PosteEnregistrement from "./pages/gec/PosteEnregistrement";
import Armoire from "./pages/gec/Armoire";
import Salle  from "./pages/ged/Salle";
import Meuble from "./pages/ged/Meuble";
import Conteneur from "./pages/ged/Conteneur";
import Demande from "./pages/ged/Demande";
import Interims from "./pages/generic/Interims";


const Home = () => {
    const [menuGaucheValues,setMenuGaucheValues]=useState('');

    const [panes, setPanes] = useState([{size: "20%",min: "15%",collapsible: true,},
        {},
        {size: "30%",min: "15%",collapsible: true,},]);
    const location = useLocation();
   /*  const navigate = useNavigate(); */
    const [transition,setTransition]=useState(true);
   
    const onChange = (event) => {
        setPanes(event.newState);
    };
   
    //const user= location.state.user;
  const user =JSON.parse(sessionStorage.getItem("user"));
    
  const UrlStat=URL_PREFIX+'gec/getMesStatsCourriers?idUtilisateur='+user.id;
  const [statData, setStatData] = useState([]);


  useEffect (()=>{
    GetDataOnce(UrlStat).then((rP)=>{
      setStatData(rP);
    });
  },[UrlStat]);

  useEffect (()=>{
    const interval = setInterval(() => {
      GetDataOnce(UrlStat).then((rP)=>{
        setStatData(rP);
      });
    }, REFRESH_TIME);
    return () => clearInterval(interval);
  },[UrlStat]);

 
  useEffect(()=>{
        setTimeout(()=>{
            setTransition(false);
        },500)
        setTransition(true);
    },[location.state.page])
    
   const handleMenuGaucheLang=(value)=>{
    setMenuGaucheValues(value);
   };

   const handleStat=()=>{
    GetDataOnce(UrlStat).then((rP)=>{
      setStatData(rP);
    });
   }
    
 
    
      return (
        <div >

            <Splitter panes={panes} onChange={onChange}  className="spliter">
            <div className="pane-content">
                <div className="top-div">GED-CIPRES <img src={logoFil}  alt="" width="15%" height="90%"   /></div>
                {user&& <MenuGauche user={user} menuGaucheValues={menuGaucheValues}/>}
            </div>
            <div className="pane-content">
                <div className="menu-haut">
                   {user&& <MenuHaut user={user} handleMenuGaucheLang={handleMenuGaucheLang} statistiques={statData} handleStat={handleStat}/>}

                    {transition&&
                    <div className="Transition">
                        <img src={loading3}  alt="" width="100%" height="100%" />
                    </div>}

                    {!transition&&
                        <div >
                    {location.state.page==='AideUtilisateurs'&& <AideUtilisateurs/>}
                    {user&& location.state.page==='TableauDeBord'&& <TableauDeBord  currentuser={user} statistiques={statData}  handleStat={handleStat}/>}
                    {user&& location.state.page==='generic_AideFaq_consultation' && <Faqs table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='generic_AideDocument'&& <Aides table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='generic_Interim'&& <Interims table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='generic_Droit'&& <Droits table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='generic_Groupe'&& <Groupes table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='generic_Profil'&& <Profils table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='generic_Utilisateur'&& <Utilisateurs table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='generic_Parametre'&& <Parametre table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='generic_Sauvegarde'&& <Sauvegarde table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='generic_Trace'&& <Traces table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='CourrierArrivee'&& <CourrierArrivee  currentuser={user} handleStat={handleStat}/>}
                    {user&& location.state.page==='CourrierDepart'&& <CourriersDepart  currentuser={user} handleStat={handleStat}/>}
                    {user&& location.state.page==='PlanDeClassement'&& <PlanClassement currentuser={user}/>}
                    {user&& location.state.page==='Archives'&& <Archives currentuser={user}/>}
                    {user&& location.state.page==='generic_Employe'&& <Employes table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='ged_TypeDocument'&& <TypeDocument table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='ged_SousTypeDocument'&& <SousTypeDocument table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='gec_TypeCourrierArrivee'&& <TypeCourrierArrivee table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='gec_TypeCourrierDepart'&& <TypeCourrierDepart table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='gec_SousTypeCourrierArrivee'&& <SousTypeCourrierArrivee table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='gec_SousTypeCourrierDepart'&& <SousTypeCourrierDepart table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='gec_PosteEnregistrement'&& <PosteEnregistrement table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='gec_Armoire'&& <Armoire table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='ged_Salle'&& <Salle table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='ged_Meuble'&& <Meuble table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='ged_Conteneur'&& <Conteneur table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='ged_Demande'&& <Demande table={location.state.page} currentuser={user}/>}




                    {user&& location.state.page==='gec_ArchivesIntermediaire'&& <ClasseurIntermediaire table={location.state.page} currentuser={user}/>}
                    {user&& location.state.page==='generic_Etat'&& <Etats table={location.state.page} currentuser={user}/>}
                   
                    
                    </div>}

                </div>
            </div>
            </Splitter>
        
    </div>
      );
}
 
export default Home;
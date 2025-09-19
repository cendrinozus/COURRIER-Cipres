import React, {useRef } from 'react';
import { PanelBar, PanelBarItem } from "@progress/kendo-react-layout";
//import { useContext } from "react";
import {useNavigate} from 'react-router-dom';

//import { CurrentUserContext } from "./config/Context";


const MenuGauche = ({user,menuGaucheValues}) => {
    const navigate=useNavigate();
    const toastError = useRef(null);
    const handleSelect = (e) => {
        navigate('/home',{state:{page:e.target.props.id}});
       
        
    };


    //const {CurrentUser:user}=useContext(CurrentUserContext);
    


    return ( 
        <div className="panelbar-wrapper" style={{overflow:'auto', height:'95vh'}}>
        <PanelBar onSelect={handleSelect} >
            <PanelBarItem id="AideUtilisateurs" expanded={true} icon="k-icon k-i-question k-icon-20" title={menuGaucheValues.menuAideUtilisateur} className="PaneItem">                
                <PanelBarItem id="generic_AideFaq_consultation" title={menuGaucheValues.typeFAQ} icon="k-icon k-i-information colored-icon k-icon-20" className="PaneItemTin" />               
                <PanelBarItem id="generic_AideDocument" title={menuGaucheValues.typePDF} icon="k-icon k-i-file-pdf colored-icon k-icon-20" className="PaneItemTin"/>
                 {user.droits.includes('F44')&&<PanelBarItem id="generic_Interim" title={"Intérim"} icon="k-icon k-i-user colored-icon k-icon-20" className="PaneItemTin"/>}
                <div className="top-div-m"></div>
            </PanelBarItem>
            {user.droits.includes('M2')&&(
            <PanelBarItem id="GestionUtilisateurs" expanded={true} icon="k-icon k-i-myspace k-icon-20"  title={menuGaucheValues.menuGestionUtilisateur} className="PaneItem">                
                {user.droits.includes('M2_1')&&<PanelBarItem id="generic_Droit" title={menuGaucheValues.Droits} icon="k-icon k-i-checkbox-checked colored-icon k-icon-20" className="PaneItemTin"/>}               
                {user.droits.includes('M2_2')&&<PanelBarItem id="generic_Groupe" title={menuGaucheValues.Groupes} icon="k-icon k-i-tell-a-friend colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M2_3')&&<PanelBarItem id="generic_Profil" title={menuGaucheValues.Profils} icon="k-icon k-i-reddit colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M2_4')&&<PanelBarItem id="generic_Utilisateur" title={menuGaucheValues.Utilisateurs} icon="k-icon k-i-user colored-icon k-icon-20" className="PaneItemTin" />}
                <div className="top-div-m"></div>
            </PanelBarItem>)}
            {user.droits.includes('M3')&&(<PanelBarItem id="Administration" expanded={true} icon="k-icon k-icon k-i-file-mdb k-icon-20"  title={menuGaucheValues.menuAdministration} className="PaneItem">                
                {user.droits.includes('M3_1')&&<PanelBarItem id="generic_Parametre" title={menuGaucheValues.Parametres} icon="k-icon k-i-file-config colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M3_2')&&<PanelBarItem id="generic_Sauvegarde" title={menuGaucheValues.Sauvegardes} icon="k-icon k-i-text-wrap colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M3_3')&&<PanelBarItem id="generic_Trace" title={menuGaucheValues.LogsetTraces} icon="k-icon k-i-js colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M3_4')&&<PanelBarItem id="generic_AideFaq" title={menuGaucheValues.GestiondesFAQ} icon="k-icon k-i-information colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M3_5')&&<PanelBarItem id="ged_TypeDocument" title={menuGaucheValues.TypesdeDocuments} icon="k-icon k-i-file-ascx colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M3_5')&&<PanelBarItem id="ged_SousTypeDocument" title={menuGaucheValues.SousTypesdeDocuments} icon="thumbnails-left colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M3_6')&&<PanelBarItem id="gec_TypeCourrierArrivee" title="Types Courrier Arrivée" icon="k-icon k-i-file-ascx colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M3_6')&&<PanelBarItem id="gec_SousTypeCourrierArrivee" title="Sous Types Courrier Arrivée" icon="k-icon k-i-file-ascx colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M3_6')&&<PanelBarItem id="gec_TypeCourrierDepart" title="Types Courriers Départ" icon="k-icon k-i-file-ascx colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M3_6')&&<PanelBarItem id="gec_SousTypeCourrierDepart" title="Sous Types Courriers Départ" icon="k-icon k-i-file-ascx colored-icon k-icon-20" className="PaneItemTin"/>}
                <div className="top-div-m"></div>
            </PanelBarItem>)}
            {user.droits.includes('M4')&&(<PanelBarItem id="GestionSalleMeuble" expanded= {true} icon="folder-more k-icon-20"  title={menuGaucheValues.menuGestionSalleMeuble} className="PaneItem">
                {user.droits.includes('M4_1')&&<PanelBarItem id="ged_Salle" title={"Salles Archives"} icon="k-icon k-i-full-screen colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M4_2')&&<PanelBarItem id="ged_Meuble" title={menuGaucheValues.MeublesRangement} icon="k-icon k-i-mirror colored-icon k-icon-20" className="PaneItemTin" />}
                {user.droits.includes('M4_3')&&<PanelBarItem id="ged_Conteneur" title={menuGaucheValues.ConteneursArchives} icon="k-icon k-i-front-element colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M4_4')&&<PanelBarItem id="ged_Demande" title={"Demandes Archives"} icon="k-icon k-i-filter colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M4_5')&&<PanelBarItem id="gec_ArchivesIntermediaire" title={menuGaucheValues.ArchivesIntermediaire} icon="k-icon k-i-form-element colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M4_6')&&<PanelBarItem id="gec_Armoire" title={"Armoires de Bureau"} icon="k-icon k-i-aggregate-fields colored-icon k-icon-20" className="PaneItemTin"/>}
                {user.droits.includes('M4_6')&&<PanelBarItem id="gec_PosteEnregistrement" title={"Bureaux"} icon="k-icon k-i-calculator colored-icon k-icon-20" className="PaneItemTin"/>}
               
                
                <div className="top-div-m"></div>
            </PanelBarItem>)}
            {user.droits.includes('M8')&&(
            <PanelBarItem id="EtatEdition" expanded={true} icon="folder-more k-icon-20"  title={"ETATS"} className="PaneItem">
                <PanelBarItem id="generic_Etat" title={menuGaucheValues.Edition} icon="k-icon k-i-track-changes colored-icon k-icon-20" className="PaneItemTin" />
                <div className="top-div-m"></div>
            </PanelBarItem>)}
        </PanelBar>
    </div>
     );
}
 
export default MenuGauche;
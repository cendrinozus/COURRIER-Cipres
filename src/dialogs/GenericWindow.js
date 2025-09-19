import { Dialog } from 'primereact/dialog';
import FormChangerMotDePasse from '../formulaires/FormChangerMotDePasse';
import FormDroit from '../formulaires/FormDroit';
import FormFaqs from '../formulaires/FormFaqs';
import FormGroupe from '../formulaires/FormGroupe';
import FormProfil from '../formulaires/FormProfil';
import FormUtilisateur from '../formulaires/FormUtilisateur';
import FormFonction from '../formulaires/FormFonction';
import FormChoixDate from '../formulaires/Edition/FormChoixDate';
import FormEtat from '../formulaires/FormEtat';
import FormEmploye from '../formulaires/FormEmploye';
import FormCourrierArrivee from '../formulaires/FormCourrierArrivee';
import FormListeCourrier from '../formulaires/FormListeCourrier';
import FormNewDocument from '../formulaires/FormNewDocument';
import FormUpdateDocument from '../formulaires/FormUpdateDocument';
import FormOCR from '../formulaires/FormOCR';
import FormConteneur from '../formulaires/FormConteneur';
import FormTypeDocument from '../formulaires/FormTypeDocument';
import FormSousTypeDocument from '../formulaires/FormSousTypeDocument';
import FormSousTypeCourrierArrivee from '../formulaires/FormSousTypeCourrierArrivee';
import FormSousTypeCourrierDepart from '../formulaires/FormSousTypeCourrierDepart';
import FormSalle from '../formulaires/FormSalle';
import FormMeuble from '../formulaires/FormMeuble';
import FormBureau from '../formulaires/FormBureau';
import FormArmoire from '../formulaires/FormArmoire';
import FormInterim from '../formulaires/FormInterim';
import FormEtatInterim from '../formulaires/Edition/FormEtatInterim';

const GenericWindow = ({header,visibilite,handleOnhide,typeform,id,currentuser,modeFormulaire,styleWindow,typeCourrier_id}) => {   
    
    return (  
    <Dialog header={header} visible={visibilite} style={styleWindow} 
        onHide={handleOnhide} position="top-right" >
            
       {typeform==="Interim"&&modeFormulaire!=="ET"&&<FormInterim id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>} 
        {typeform==="Interim"&&modeFormulaire==="ET"&&<FormEtatInterim infosEtat={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/> }      
        {typeform==="Utilisateur"&&<FormUtilisateur id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="Profil"&&<FormProfil id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="Groupe"&&<FormGroupe id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="Droit"&&<FormDroit id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="Fonction"&&<FormFonction id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="Employe"&&<FormEmploye id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="CourrierArrivee"&&<FormCourrierArrivee id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform} typeCourrier_id={typeCourrier_id}/>}
        {typeform==="Etat"&&<FormEtat id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {["Etat_Situation_Courriers","Etat_CourrierParType","Etat_Situation_Urgent"].includes(typeform)&&<FormChoixDate infosEtat={id} currentuser={currentuser} modeFormulaire={modeFormulaire} /> /* ici id contient toutes les information de l'etat  */}
        {typeform==="AideFaq"&&<FormFaqs id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="MotDePasse"&&<FormChangerMotDePasse currentuser={currentuser} />}
        {typeform==="liste_CourrierArrivee"&&<FormListeCourrier currentuser={currentuser} typeform={typeform}/>}
        {typeform==="liste_CourrierDepart"&&<FormListeCourrier currentuser={currentuser} typeform={typeform}/>}
        {typeform==="New-Document"&&<FormNewDocument currentuser={currentuser} typedoc={id} /> /*id ici contient toutes les infos du type document*/}
        {typeform==="Update-Document"&&<FormUpdateDocument currentuser={currentuser} doc={id} modeFormulaire={modeFormulaire} /> /*id ici contient toutes les infos du document*/}
        {typeform==="OCR_CourrierArrivee"&&<FormOCR id={id} currentuser={currentuser}  typeform={typeform} /> }
        {typeform==="OCR_CourrierDepart"&&<FormOCR id={id} currentuser={currentuser}  typeform={typeform} /> }
        {typeform==="Conteneur"&&<FormConteneur id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="TypeDocument"&&<FormTypeDocument id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="SousTypeDocument"&&<FormSousTypeDocument Type_or_Soustype={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="SousTypeCourrierArrivee"&&<FormSousTypeCourrierArrivee Type_or_Soustype={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="SousTypeCourrierDepart"&&<FormSousTypeCourrierDepart Type_or_Soustype={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="Salle"&&<FormSalle id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="Meuble"&&<FormMeuble id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="PosteEnregistrement"&&<FormBureau id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}
        {typeform==="Armoire"&&<FormArmoire id={id} currentuser={currentuser} modeFormulaire={modeFormulaire} typeform={typeform}/>}


    </Dialog>
    );
}
 
export default GenericWindow;
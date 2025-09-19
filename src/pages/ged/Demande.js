import  {useRef} from 'react';
import PageGenerique from '../../PageGenerique';
import {TypeDocument as InfosFr} from "../../config/langue/fr";
import {TypeDocument as InfosEn} from "../../config/langue/en";
import {TypeDocument as InfosPor} from "../../config/langue/por";

const Demande = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const columns = [
    {field: 'id', header: 'ID',style:{minWidth:'1%'}},
    {field: 'requerant', header:"Requérant",style:{minWidth:'15%'}},
    {field: 'titreDocument', header: 'Titre Document',style:{minWidth:'25%'}},
    {field: 'dateDemande', header: 'Date Demande',style:{minWidth:'15%'}},
    {field: 'dateReceptionDocument', header: 'Date Réception',style:{minWidth:'15%'}},
    {field: 'dateRetourDocument', header: 'Date Retour',style:{minWidth:'15%'}},
    {field: 'statutDemande', header: 'Statut',style:{minWidth:'10%'}},
  ];
  const filtreGlobal=['requerant','titreDocument','dateDemande','dateReceptionDocument','dateRetourDocument','statutDemande'];
  
  const valeurcontextmenu=(element)=>
  {
    return [
      {label: "Exécuter la Demande", icon: 'pi pi-play', command: () => ref.current.executerDemande(element)},
      {label: "Retour du Document", icon: 'pi pi-arrow-left', command: () => ref.current.retourDocument(element)},
      {label: "Réception du Document", icon: 'pi pi-arrow-right', command: () => ref.current.receptionDocument(element)},
      {label: "Informations d'Archivage", icon: 'k-icon k-i-information', command: () => ref.current.infosAffichage(element)}]
  }
  
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Demande;
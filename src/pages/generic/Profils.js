import  {useRef} from 'react';
import PageGenerique from "../../PageGenerique";
import {Profils as InfosFr} from "../../config/langue/fr";
import {Profils as InfosEn} from "../../config/langue/en";
import {Profils as InfosPor} from "../../config/langue/por";

const Profils = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const columns = [
    {field: 'id', header: 'ID'},
    {field: 'nom', header: texteValues.nom, style:{minWidth:'30%'}},
    {field: 'description', header: texteValues.description ,style:{minWidth:'60%'}}
  ];
  const filtreGlobal=['nom', 'description'];
  const valeurcontextmenu=(element)=>
  {
    return [ 
      {label: texteValues.affectation, icon: 'k-icon k-i-arrows-swap',
       command: () => ref.current.affecterEnregistrement(element,'generic.Profil',element.id,'droits','generic.Droit')},
      {label: texteValues.Visualiser, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherEnregistrement(element)},
      {label: texteValues.dupliquer, icon: 'k-icon k-i-copy', command: () => ref.current.dupliquerEnregistrement(element)},
      {label: texteValues.droitsProfil, icon: 'k-icon k-i-layout', command: () => ref.current.detailsEnregistrement(element,element.nom,'droit')},
      {label: texteValues.groupeProfil, icon: 'k-icon k-i-myspace', command: () => ref.current.detailsEnregistrement(element,element.nom,'groupe')},
      {label: texteValues.modifier, icon: 'k-icon k-i-change-manually', command: () => ref.current.modifierEnregistrement(element)},
      {label: texteValues.supprimer, icon: 'k-icon k-i-delete', command: () => ref.current.supprimerEnregistrement(element)}]
    
  }
 
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Profils;
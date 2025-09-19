import  {useRef} from 'react';
import PageGenerique from "../../PageGenerique";
import {Utilisateurs as InfosFr} from "../../config/langue/fr";
import {Utilisateurs as InfosEn} from "../../config/langue/en";
import {Utilisateurs as InfosPor} from "../../config/langue/por";

const Utilisateurs = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const columns = [
    {field: 'id', header: 'ID'},
    {field: 'nom', header: texteValues.nom, style:{minWidth:'20%'}},
    {field: 'prenoms', header: texteValues.prenoms, style:{minWidth:'25%'}},
    {field: 'login', header: texteValues.login, style:{minWidth:'15%'}},
    {field: 'email', header: texteValues.email, style:{minWidth:'30%'}}
  ];
  const filtreGlobal=['nom', 'prenoms', 'login', 'email'];

  const valeurcontextmenu=(element)=>
  {
    const menu=[
      {index:0,label:<span style={{ color: "red" }} > Importer le Fichier Nmérique de la Signature </span>, 
      icon: 'k-icon k-i-upload', command: () => ref.current.importerSignature(element)},
      {label:texteValues.Visualiser, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherEnregistrement(element)},
      {label: texteValues.dupliquer, icon: 'k-icon k-i-copy', command: () => ref.current.dupliquerEnregistrement(element)},
      {label: texteValues.droitsUtilisateur, icon: 'k-icon k-i-layout', 
        command: () => ref.current.elementsEnregistrement(element,element.nom+' '+element.prenoms,'Droit')},
      {label: texteValues.groupeUtilisateur, icon: 'k-icon k-i-myspace', command: () => ref.current.detailsEnregistrement(element,element.nom,'groupe')},
      {label: texteValues.modifier, icon: 'k-icon k-i-change-manually', command: () => ref.current.modifierEnregistrement(element)},
      {label: texteValues.reinitialiser, icon: 'k-icon k-i-reset', command: () => ref.current.reinitialiserMDP(element)},
      {label: texteValues.supprimer, icon: 'k-icon k-i-delete', command: () => ref.current.supprimerEnregistrement(element)}]
    
      let filteredMenu=menu
      if(!currentuser.droits.includes('F33')){
        filteredMenu=filteredMenu.filter(e=>e.index!==0);
      }

    return filteredMenu;
    
  }
  
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Utilisateurs;
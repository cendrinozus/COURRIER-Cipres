import  {useRef} from 'react';
import PageGenerique from "../../PageGenerique";
import {Utilisateurs as InfosFr} from "../../config/langue/fr";
import {Utilisateurs as InfosEn} from "../../config/langue/en";
import {Utilisateurs as InfosPor} from "../../config/langue/por";

const Employes = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const columns = [
    {field: 'id', header: 'ID'},
    {field: 'nom', header: texteValues.nom, style:{minWidth:'30%'}},
    {field: 'prenoms', header: texteValues.prenoms, style:{minWidth:'40%'}},
    {field: 'appellation', header: "Appellation", style:{minWidth:'20%'}}
  ];
  const filtreGlobal=['nom', 'prenoms', 'appellation'];

  const valeurcontextmenu=(element)=>
  {
    const menu=[
     
      {label:texteValues.Visualiser, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherEnregistrement(element)},
      {label: texteValues.dupliquer, icon: 'k-icon k-i-copy', command: () => ref.current.dupliquerEnregistrement(element)},
      {label: texteValues.modifier, icon: 'k-icon k-i-change-manually', command: () => ref.current.modifierEnregistrement(element)},
      {label: texteValues.supprimer, icon: 'k-icon k-i-delete', command: () => ref.current.supprimerEnregistrement(element)}]
    
     /*  let filteredMenu=menu
      if(!currentuser.droits.includes('F33')){
        filteredMenu=filteredMenu.filter(e=>e.index!==0);
      }
 */
    return menu;
    
  }
  
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Employes;
import  {useRef} from 'react';
import PageGenerique from "../../PageGenerique";
import {Droits as InfosFr} from "../../config/langue/fr";
import {Droits as InfosEn} from "../../config/langue/en";
import {Droits as InfosPor} from "../../config/langue/por";


const Droits = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const columns = [
    {field: 'id', header: 'ID'},
    {field: 'code', header: texteValues.code ,style:{minWidth:'10%'}},
    {field: 'module', header: texteValues.module ,style:{minWidth:'15%'}},
    {field: 'menu', header: texteValues.menu ,style:{minWidth:'25%'}},
    {field: 'libelle', header:texteValues.libelle ,style:{minWidth:'40%'}}
  ];
  const filtreGlobal=['code', 'module', 'menu', 'libelle'];
  
  const valeurcontextmenu=(element)=>
  {
    return [ {label: texteValues.Visualiser, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherEnregistrement(element)},
    {label: texteValues.groupeDroit, icon: 'k-icon k-i-myspace', command: () => ref.current.elementsEnregistrement(element,element.code,'Groupe')},
    {label: texteValues.modifier, icon: 'k-icon k-i-change-manually', command: () => ref.current.modifierEnregistrement(element)},
    {label: texteValues.profilDroit, icon: 'k-icon k-i-aggregate-fields', command: () => ref.current.detailsEnregistrement(element,element.code,'profil')},
    {label: texteValues.utilisateurDroit, icon: 'k-icon k-i-tell-a-friend', command: () => ref.current.elementsEnregistrement(element,element.code,'Utilisateur')},
    {label: texteValues.supprimer, icon: 'k-icon k-i-delete', command: () => ref.current.supprimerEnregistrement(element)}]
  }
  
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Droits;
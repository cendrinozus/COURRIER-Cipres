import  {useRef} from 'react';
import PageGenerique from '../../PageGenerique';
import {TypeDocument as InfosFr} from "../../config/langue/fr";
import {TypeDocument as InfosEn} from "../../config/langue/en";
import {TypeDocument as InfosPor} from "../../config/langue/por";

const Meuble = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const columns = [
    {field: 'id', header: 'ID',style:{minWidth:'1%'}},
    {field: 'code', header: texteValues.code,style:{minWidth:'15%'}},
    {field: 'type', header: 'Type',style:{minWidth:'15%'}},
    {field: 'nombreEtageres', header: 'Rangés',style:{minWidth:'15%'}},
    {field: 'nombreCompartimentsParEtagere', header: 'Colonnes',style:{minWidth:'15%'}},
    {field: 'laSalle', header: 'Salle du Meuble',style:{minWidth:'30%'}},
  ];
  const filtreGlobal=['code','type','laSalle'];
  
  const valeurcontextmenu=(element)=>
  {
    return [
      {label: texteValues.Visualiser, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherEnregistrement(element)},
      {label: "Dupliquer", icon: 'k-icon k-i-copy', command: () => ref.current.dupliquerEnregistrement(element)},
      {label: "Modifier", icon: 'k-icon k-i-change-manually', command: () => ref.current.modifierEnregistrement(element)},
      {label: "Supprimer", icon: 'k-icon k-i-delete', command: () => ref.current.supprimerEnregistrement(element)},
      {label: 'Voir les compartiments de ce meuble', icon: 'k-icon k-i-thumbnails-down', command: () => ref.current.elementsEnregistrement(element,element.code,'Compartiment')}]
  }
  
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Meuble;
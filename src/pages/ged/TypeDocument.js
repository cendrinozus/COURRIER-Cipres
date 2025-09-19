import  {useRef} from 'react';
import PageGenerique from '../../PageGenerique';
import {TypeDocument as InfosFr} from "../../config/langue/fr";
import {TypeDocument as InfosEn} from "../../config/langue/en";
import {TypeDocument as InfosPor} from "../../config/langue/por";

const TypeDocument = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const columns = [
    {field: 'id', header: 'ID',style:{minWidth:'1%'}},
    {field: 'code', header: texteValues.code,style:{minWidth:'10%'}},
    {field: 'incrementConteneur', header: texteValues.incrementConteneur,style:{minWidth:'15%'}},
    {field: 'incrementDocument', header: texteValues.incrementDocument,style:{minWidth:'15%'}},
    {field: 'nom', header: texteValues.nom,style:{minWidth:'50%'}},
  ];
  const filtreGlobal=['code', 'incrementConteneur', 'incrementDocument', 'nom'];
  
  const valeurcontextmenu=(element)=>
  {
    return [
      {label: texteValues.ajouSousType, icon: 'k-icon k-i-plus-circle', command: () => ref.current.ajouterSousTypeDocument(element)},
      {label: texteValues.Visualiser, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherEnregistrement(element)},
      {label: texteValues.VisualiserSoutype, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherSoustype(element)},
      {label: texteValues.dupliquer, icon: 'k-icon k-i-copy', command: () => ref.current.dupliquerEnregistrement(element)},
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
 
export default TypeDocument;
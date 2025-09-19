import  {useRef} from 'react';
import PageGenerique from '../../PageGenerique';
import {TypeDocument as InfosFr} from "../../config/langue/fr";
import {TypeDocument as InfosEn} from "../../config/langue/en";
import {TypeDocument as InfosPor} from "../../config/langue/por";

const TypeCourrierArrivee = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const columns = [
    {field: 'id', header: 'ID',style:{minWidth:'1%'}},
    {field: 'code', header: texteValues.code,style:{minWidth:'10%'}},
    {field: 'incrementConteneur', header:"Conteneur",style:{minWidth:'15%'}},
    {field: 'incrementCourrierArrivee', header: "Courriers",style:{minWidth:'15%'}},
    {field: 'nom', header: "Libellé",style:{minWidth:'50%'}},
  ];
  const filtreGlobal=['code', 'incrementConteneur', 'incrementCourrierArrivee', 'nom'];
  
  const valeurcontextmenu=(element)=>
  {
    return [
      {label: "Ajouter un Sous type à ce type de courrier", icon: 'k-icon k-i-plus-circle', command: () => ref.current.ajouterSousTypeCourrier(element)},
      {label: texteValues.Visualiser, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherEnregistrement(element)},
      {label: texteValues.VisualiserSoutype, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherSoustype(element)},
      {label: "Dupliquer", icon: 'k-icon k-i-copy', command: () => ref.current.dupliquerEnregistrement(element)},
      {label: "Modifier", icon: 'k-icon k-i-change-manually', command: () => ref.current.modifierEnregistrement(element)},
      {label: "Supprimer", icon: 'k-icon k-i-delete', command: () => ref.current.supprimerEnregistrement(element)}]
  }
  
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default TypeCourrierArrivee;
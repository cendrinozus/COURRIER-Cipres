import  {useRef} from 'react';
import PageGenerique from '../../PageGenerique';
import {TypeDocument as InfosFr} from "../../config/langue/fr";
import {TypeDocument as InfosEn} from "../../config/langue/en";
import {TypeDocument as InfosPor} from "../../config/langue/por";

const SousTypeCourrierDepart = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);

  const columns = [
    {field: 'id', header: 'ID',style:{minWidth:'1%'}},
    {field: 'code', header: texteValues.code,style:{minWidth:'10%'}},
    {field: 'nom', header: texteValues.nom,style:{minWidth:'40%'}},
    {field: 'totalElements', header:"Sous-Types",style:{minWidth:'15%'}},
    {field: 'feuille', header:  "Feuille?",style:{minWidth:'10%'}},
    {field: 'dureeDeVie', header:texteValues.dureeDeVie,style:{minWidth:'10%'}},
  ];
  const filtreGlobal=['code','nom', 'totalElements', 'feuille',  'dureeDeVie'];
  
  const valeurcontextmenu=(element)=>
  {
    return [
      {label: "Ajouter un sous-type à ce type de courrier", icon: 'k-icon k-i-plus-circle', command: () => ref.current.ajouterSousTypeCourrier(element)},
      {label: texteValues.Visualiser, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherEnregistrement(element)},
     /*  {label: texteValues.VisualiserSoutype, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherSousSoustype(element)}, */
      {label: texteValues.modifier, icon: 'k-icon k-i-change-manually', command: () => ref.current.modifierEnregistrement(element)},
      {label:texteValues.supprimer, icon: 'k-icon k-i-delete', command: () => ref.current.supprimerEnregistrement(element)}]
  }
  
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default SousTypeCourrierDepart;
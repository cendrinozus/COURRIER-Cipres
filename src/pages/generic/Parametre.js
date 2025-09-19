import  {useRef} from 'react';
import PageGenerique from "../../PageGenerique";
import {Parametres as InfosFr} from "../../config/langue/fr";
import {Parametres as InfosEn} from "../../config/langue/en";
import {Parametres as InfosPor} from "../../config/langue/por";

const Parametre = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const columns = [
    {field: 'id', header: 'ID'},
    {field: 'libelle', header: texteValues.libelle,style:{minWidth:'40%'}},
    {field: 'valeur', header: texteValues.valeur,style:{minWidth:'50%'}}
  ];
  const filtreGlobal=['libelle', 'valeur'];
  
  const valeurcontextmenu=(element)=>
  {
    return [ {label: texteValues.Visualiser, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherEnregistrement(element)},
    {label: texteValues.modifier, icon: 'k-icon k-i-change-manually', command: () => ref.current.modifierEnregistrement(element)}]
  }
  
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Parametre;
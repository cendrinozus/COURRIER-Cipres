import  {useRef} from 'react';
import PageGenerique from "../../PageGenerique";
import {AideFaq as InfosFr} from "../../config/langue/fr";
import {AideFaq as InfosEn} from "../../config/langue/en";
import {AideFaq as InfosPor} from "../../config/langue/por";

const Faqs = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);

  const columns = [
    {field: 'id', header: 'ID'},
    {field: 'module', header: texteValues.module,style:{minWidth:'10%'}},
    {field: 'question', header: texteValues.question,style:{minWidth:'80%'}}
  ];
  const filtreGlobal=['module', 'question'];

  const valeurcontextmenu=(element)=>
  {
    
      return [ {label:  texteValues.Visualiser, icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherEnregistrement(element)},
      {label:  texteValues.dupliquer, icon: 'k-icon k-i-copy', command: () => ref.current.dupliquerEnregistrement(element)},
      {label:  texteValues.modifier, icon: 'k-icon k-i-change-manually', command: () => ref.current.modifierEnregistrement(element)},
      {label:  texteValues.supprimer, icon: 'k-icon k-i-delete', command: () => ref.current.supprimerEnregistrement(element)}]
    
  }
  
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Faqs;
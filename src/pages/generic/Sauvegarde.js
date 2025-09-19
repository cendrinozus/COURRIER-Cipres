import  {useRef} from 'react';
import PageGenerique from "../../PageGenerique";
import {Sauvegarde as InfosFr} from "../../config/langue/fr";
import {Sauvegarde as InfosEn} from "../../config/langue/en";
import {Sauvegarde as InfosPor} from "../../config/langue/por";

const Sauvegarde = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const columns = [
    {field: 'id', header: 'ID'},
    {field: 'dateSauvegarde', header: texteValues.dateSauvegarde,style:{minWidth:'15%'}},
    {field: 'nomFichier', header:  texteValues.nomFichier,style:{minWidth:'30%'}},
    {field: 'chemin', header:  texteValues.chemin,style:{minWidth:'45%'}}
  ];
  const filtreGlobal=['dateSauvegarde', 'nomFichier','chemin'];
  
  const valeurcontextmenu=(element)=>
  {
    return [
      {label:  texteValues.supprimer, icon: 'k-icon k-i-delete', command: () => ref.current.supprimerEnregistrement(element)}]
  }
  
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Sauvegarde;
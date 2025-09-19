import  {useRef} from 'react';
import PageGenerique from "../../PageGenerique";
import {Traces as InfosFr} from "../../config/langue/fr";
import {Traces as InfosEn} from "../../config/langue/en";
import {Traces as InfosPor} from "../../config/langue/por";

const Traces = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const columns = [
    {field: 'id', header: 'ID',style:{minWidth:'1%'}},
    {field: 'action_', header: texteValues.action,style:{minWidth:'20%'}},
    {field: 'par', header: texteValues.par,style:{minWidth:'15%'}},
    {field: 'dateEnregistrement', header: texteValues.dateEnregistrement,style:{minWidth:'10%'}},
    {field: 'heureEnregistrement', header: texteValues.heureEnregistrement,style:{minWidth:'10%'}},
    {field: 'description', header: texteValues.description,style:{minWidth:'40%'}}
  ];
  const filtreGlobal=['action_', 'par', 'dateEnregistrement', 'heureEnregistrement','description'];
  
  const valeurcontextmenu=(element)=>
  {
    return [
      {label: texteValues.supprimer, icon: 'k-icon k-i-delete', command: () => ref.current.supprimerEnregistrement(element)}]
  }
  
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Traces;
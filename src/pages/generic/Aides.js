import  {useRef} from 'react';
import PageGenerique from '../../PageGenerique';
import {AidePDF as InfosFr} from "../../config/langue/fr";
import {AidePDF as InfosEn} from "../../config/langue/en";
import {AidePDF as InfosPor} from "../../config/langue/por";

const Aides = ({table,currentuser}) => {
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);

  const columns = [
    {field: 'id', header: 'ID'},
    {field: 'module', header: texteValues.module ,style:{minWidth:'15%'}},
    {field: 'description', header: texteValues.description ,style:{minWidth:'75%'}}
  ];
  const filtreGlobal=['module', 'description'];
  
  const valeurcontextmenu=(element)=>
  {
    return [{label: texteValues.Visualiser, icon: 'k-icon k-i-toggle-full-screen-mode', 
    command: () => ref.current.afficherPDF(element)}] 
  }
  
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Aides;
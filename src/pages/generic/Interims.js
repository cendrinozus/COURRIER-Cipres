import  {useRef} from 'react';
import PageGenerique from '../../PageGenerique';

const Interims = ({table,currentuser}) => {
  const ref = useRef(null);
  const columns = [
    {field: 'id', header: 'ID'},
    {field: 'reference', header: "Référence",style:{minWidth:'20%'}},
    {field: 'nomprenoms', header:  "Intérimaire",style:{minWidth:'40%'}},
    {field: 'debut', header:  "Début",style:{minWidth:'15%'}},
    {field: 'fin', header:  "Fin",style:{minWidth:'15%'}},
  ];
  const filtreGlobal=['reference', 'interimaire', 'debut', 'fin'];
  const valeurcontextmenu=(element,elements)=>
  {
    return [ 
    {ordre:0,label:  "Visualiser", icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherEnregistrement(element)},
    {ordre:1,label:  "Modifier", icon: 'k-icon k-i-change-manually', command: () => ref.current.modifierEnregistrement(element)},
    {ordre:2,label:  "Annuler", icon: 'k-icon k-i-delete', command: () => ref.current.annulerInterim(element)} ]
  }
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Interims;
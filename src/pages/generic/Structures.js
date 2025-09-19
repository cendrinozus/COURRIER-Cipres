import  {useRef} from 'react';
import PageGenerique from '../../PageGenerique';

const Structures = ({table,currentuser}) => {
  const ref = useRef(null);
  const columns = [
    {field: 'id', header: 'ID'},
    {field: 'code', header: "Code",style:{minWidth:'20%'}},
    {field: 'libelle', header:  "Libellé",style:{minWidth:'70%'}},
  ];
  const filtreGlobal=['code', 'libelle'];
  const valeurcontextmenu=(element,elements)=>
  {
    return [ 
    {label:  "Visualiser", icon: 'k-icon k-i-toggle-full-screen-mode', command: () => ref.current.afficherEnregistrement(element)},
    {label:  "Dupliquer cette Structure", icon: 'k-icon k-i-copy', command: () => ref.current.dupliquerEnregistrement(element)},
    {label:  "Modifier les informations de cette Structure", icon: 'k-icon k-i-change-manually', command: () => ref.current.modifierEnregistrement(element)},
    {label:  "Supprimer", icon: 'k-icon k-i-delete', command: () => ref.current.supprimerEnregistrement(element)}]
  }
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default Structures;
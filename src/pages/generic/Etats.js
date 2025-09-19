import  {useRef} from 'react';
import PageGenerique from '../../PageGenerique';

const Etats = ({table,currentuser}) => {
  const ref = useRef(null);
  const columns = [
    {field: 'id', header: 'ID'},
    {field: 'module', header: "Module",style:{minWidth:'15%'}},
    {field: 'libelle', header: "Libellé",style:{minWidth:'70%'}},
    {field: 'print', header: "...",style:{width:'5%'}},
  ];
  const filtreGlobal=['module', 'libelle'];
  const valeurcontextmenu=(element)=>
  {
    const menu=[ {label:  "Modifier", icon: 'k-icon k-i-change-manually', command: () => ref.current.modifierEnregistrement(element)},
    ]
    let filteredMenu=menu;
    if(!currentuser.droits.includes('F39')){
      filteredMenu=filteredMenu.filter(e=>e.label!=="Modifier");
    }
   

    return filteredMenu;
  }

  

  return (
    <div>

      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu} />
    </div>
  );
}
 
export default Etats;
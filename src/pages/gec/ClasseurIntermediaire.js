import  {useRef} from 'react';
import PageGenerique from '../../PageGenerique';
import {Classeur as InfosFr} from "../../config/langue/fr";
import {Classeur as InfosEn} from "../../config/langue/en";
import {Classeur as InfosPor} from "../../config/langue/por";

const ClasseurIntermediaire = ({table,currentuser}) => {
  
  const ref = useRef(null);
  const lang=window.sessionStorage.getItem("lang");
  const texteValues=lang==="FRA"?InfosFr:(lang==="ENG"?InfosEn:InfosPor);
  const columns = [
    {field: 'id', header: 'ID',style:{minWidth:'1%'}},
    {field: 'type', header: texteValues.type,style:{minWidth:'10%'}},
    {field: 'code', header:  texteValues.code,style:{minWidth:'20%'}},
    {field: 'description', header:  texteValues.description,style:{minWidth:'40%'}},
    {field: 'leCasier', header: texteValues.leCompartiment,style:{minWidth:'20%'}},
  ];
  const filtreGlobal=['type','code','description','leCasier'];
  const valeurcontextmenu=(element)=>
  {
    return [ {label:  texteValues.retourArchive, icon: 'pi pi-directions', command: () => ref.current.retourAuxArchives(element)},
    {label:  texteValues.documentConteneur, icon: 'k-icon k-i-aggregate-fields', 
    command: () => ref.current.contenuClasseur(element)},
    {label:  texteValues.qrCodeConteneur, icon: 'pi pi-qrcode', command: () => ref.current.afficherQRCode(element)},
    {label:  texteValues.supprimer, icon: 'k-icon k-i-delete', command: () => ref.current.supprimerConteneur(element)}]
  }
  return (
    <div>
      <PageGenerique ref={ref} table={table} currentuser={currentuser} columns={columns} 
      filtreGlobal={filtreGlobal} valeurcontextmenu={valeurcontextmenu}/>
    </div>
  );
}
 
export default ClasseurIntermediaire;
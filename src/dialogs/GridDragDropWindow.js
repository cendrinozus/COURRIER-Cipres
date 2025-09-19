import { Dialog } from 'primereact/dialog';
import AffectationGrid from '../grid/AffectationGrid';




const GridDragDropWindow = ({header,visibilite,handleOnhide,infosAffectation}) => {
    


    return ( 
    <div>
      <Dialog header={header} visible={visibilite} style={{ width: '80%'}} 
            onHide={handleOnhide} position="top">
        <AffectationGrid infosAffectation={infosAffectation}/>
      </Dialog>
    </div>
     );
}
 
export default GridDragDropWindow;
import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs";
const Erreur = ({Message,Titre,toggleDialog}) => {

    
    return (  
        <div>
     
      { 
        <Dialog title={Titre} onClose={toggleDialog}>
          <p style={{ margin: "25px", textAlign: "center" }}>
            {Message}
          </p>
          <DialogActionsBar>
            <button
              className="k-button k-button-md k-rounded-md k-button-solid k-button-solid-base"
              onClick={toggleDialog}
            >
              OK
            </button>
          </DialogActionsBar>
        </Dialog>
      }
    </div>
  );
}
 
export default Erreur;
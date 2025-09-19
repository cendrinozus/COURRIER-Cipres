import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs";
const Confirm = ({Titre,Message,toggleDialog}) => {

  /* const supprimertoggleDialog = (choix) => {
    if(choix==='oui')
    {
      const infosTosend={"ids":id.toString(),"classe":UrlClasse,"lastUserId":currentuser.id.toString()};
      const result=SendData(projet+LePackage+'/supprimer',infosTosend);

       let infosToSend={...dataItem,classe:'generic.Utilisateur',lastUserId:currentuser.id};
      let url='gedcipres/generic/ajouter';
      if(id!==-1)
        url='gedcipres/generic/modifier';
      if(modeFormulaire==="D")
        infosToSend={...infosToSend,id:"-1"}; 
      
      const result=SendData(url,infosToSend);

      const reponse=()=>{
        result.then((r)=>{
            if(r.success)
              toast.current.show({severity:'success', summary: 'Success', detail:'Suppression effectuée avec succès', life: 3000});
            else
              toast.current.show({severity:'error', summary: 'Echec', detail:'Echec de suppression !', life: 3000});
        })
      }
      reponse();
    }
    setMessage('');
    setId(-1);
    navigate(0);
  }; */

    
    return (  
        <div>
     
          { 
            <Dialog title={Titre} onClose={toggleDialog} modal>
              <p style={{ margin: "25px", textAlign: "center",fontSize:"20px" }}>{Message}</p>
              <DialogActionsBar>
                <button
                  className="k-button k-button-md k-rounded-md k-button-solid k-button-solid-base"
                  onClick={()=>toggleDialog('oui')}>
                  Oui
                </button>
                <button
                  className="k-button k-button-md k-rounded-md k-button-solid k-button-solid-base"
                  onClick={()=>toggleDialog('non')}>
                  Non
                </button>
              </DialogActionsBar>
            </Dialog>
          }
        </div>
  );
}
 
export default Confirm;
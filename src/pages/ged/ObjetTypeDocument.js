
const ObjetTypeDocument = ({typeDoc,handleTypeDocOnclick,handleNewDocOnclick}) => {
    return ( 
        <div className="Objet-type-document">
            <div className="New-objet-type-document" style={{cursor: 'pointer'}} onClick={()=>handleNewDocOnclick(typeDoc)}>
                <div  className="pi pi-save"
                    style={{color:"#AD522D",float:"left",marginLeft:"5px",marginTop:"10px",width:"25px",fontSize:"15px"}} >
           
                </div>
                <div style={{color:"#AD522D",width:"20px",float:"left", marginTop:"5px"}}> {typeDoc.code}</div>
            </div> 
            <div className="Titre2-objet-type-document" style={{cursor: 'pointer'}} onClick={()=>handleTypeDocOnclick(typeDoc)} >
               
                <div style={{marginTop:'10px'}}>
                    {typeDoc.nom}
                </div>
            </div>
           
        </div>
     );
}
 
export default ObjetTypeDocument;
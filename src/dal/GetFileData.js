/*sfc pour générer le code du composant*/
const GetFileData =  (url) => {     
    
    const result=fetch(url, {
        method:'GET',
        //headers:{'Accept': 'application/pdf',"Content-Type": "application/pdf"}
    }).then((response)=>{
        if(!response.ok){
            console.log("Désolé! une erreur est survenue!");
        }
        return response.blob();
    })
    .then((blob)=>{
        return blob;
    });
   
    return result;
}

export default GetFileData;
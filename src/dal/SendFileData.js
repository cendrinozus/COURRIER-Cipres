/*sfc pour générer le code du composant*/
const SendFileData =  (url,postdata) => {     
    
    const result=fetch(url, {
        // content-type header should not be specified!
        method: 'POST',
        body: postdata,
      })
    .then((response)=>{
        if(!response.ok){
            console.log("Désolé! une erreur est survenue!");
        }
        return response.json();
    })
    .then((data)=>{
        console.log(data);
        return data;
    });
   
    return result;
}

export default SendFileData;
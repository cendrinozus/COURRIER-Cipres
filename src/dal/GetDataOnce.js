/*sfc pour générer le code du composant*/
const GetDataOnce =  (url) => {     
    
    const result=fetch(url, {
        method:'GET',
        headers:{'Accept': 'application/json',"Content-Type": "application/json"}
    }).then((response)=>{
        if(!response.ok){
            console.log("Désolé! une erreur est survenue!");
        }
        return response.json();
    })
    .then((data)=>{
        return data;
    });
   
    return result;
}

export default GetDataOnce;
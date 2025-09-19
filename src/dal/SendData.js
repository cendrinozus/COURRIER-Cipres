/*sfc pour générer le code du composant*/
const SendData =  (url,postdata) => {     
    
    const result=fetch(url, 
    postdata?{method:'POST',headers:{"Content-Type": "application/json"}, body: JSON.stringify(postdata)}
    :{ method:'GET', headers:{"Content-Type": "application/json"}})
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

export default SendData;
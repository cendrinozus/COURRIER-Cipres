/*sfc pour générer le code du composant*/
const GetDataOnceLazy =  (url,params) => {  
   


    const queryParams = params
                ? Object.keys(params)
                      .map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(params[k]))
                      .join('&')
                : '';

    /* console.log("wwwwwwwwwwwwww")  ;
    console.log(url+queryParams.replace("first=","start=").replace("&rows=","&limit=")) ; */


    const result=fetch(url+queryParams.replace("first=","start=").replace("&rows=","&limit="), {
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

export default GetDataOnceLazy;
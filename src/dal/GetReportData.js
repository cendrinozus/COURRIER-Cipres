/*sfc pour générer le code du composant*/
const GetReportData =  (url) => { 
    
    /* url='http://192.168.1.45:8080/jasperserver/rest_v2/reports/reports/Etat_PrevisionBudgetaireOfType.pdf?paramType=FORMATION' */
    let base64 = require("base-64");
    let serverUserName="jasperadmin";
    let serverPassWord="jasperadmin";

    let requestOptions = {
          method: "GET",
          headers: {Authorization: "Basic " + base64.encode(serverUserName+":"+serverPassWord)}
        };
        
    
    const result=fetch(url, requestOptions).then((response)=>{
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

export default GetReportData;
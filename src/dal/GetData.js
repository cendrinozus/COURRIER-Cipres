import { useState,useEffect } from "react";
/*sfc pour générer le code du composant*/
const GetData = (url) => {

    const [data,setData]=useState([]);
    const [Isloadind,setIsloading]=useState(true);
    const [Erreur, SetErreur]=useState(null);
    const makeAPICall = async (url) => {
        try {
            const response = await fetch(url, {mode:'cors'});
            const data = await response.json();
            setData(data);
            setIsloading(false);
            SetErreur(null);
        }
        catch (e) {
          console.log(e)
          setIsloading(false);
          SetErreur("Désolé! une erreur est survenue!");
        }
      }

    useEffect (()=>{
        makeAPICall(url);
    },[url]);
    return {data,Isloadind,Erreur};
}



export default GetData;
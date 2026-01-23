import {  useState } from "react";
import {useNavigate} from 'react-router-dom';
import { Button } from "@progress/kendo-react-buttons";
import { Input } from "@progress/kendo-react-inputs";
import md5 from "md5";
import Erreur from "./dialogs/Erreur";
import logo from  './img/logo.png';
import SendFormData from "./dal/SendFormData";
import { URL_PREFIX ,TYPE_DEPLOY} from "./config/url-prefix";
//import { CurrentUserContext } from "./config/Context";

const Connexion = () => {
    const [login,Setlogin]=useState('');
    const [passSimple,SetPassSimple]=useState('');
    const navigate=useNavigate();
    const [visible, setVisible] = useState(false);
    const[message,setMessage]=useState('');
    //const {setCurrentUser}=useContext(CurrentUserContext);
    
    const toggleDialog = () => {
        setVisible(!visible);
    };

    const HandleSubmit=(e)=>{
        e.preventDefault();

        
        
        var formData = new FormData();
        formData.append("login",login);
        if(TYPE_DEPLOY==="DEV")
        {
            formData.append("motDePasse",md5(passSimple).toUpperCase());
        }
        else{
            formData.append("motDePasse",passSimple); 
        }
        
        //requete serveur
        //traitment
        SendFormData(URL_PREFIX+'generic/authentifier',formData).then((r)=>{
            if(r.success)
            {
                sessionStorage.setItem("user",JSON.stringify({id:r.id,motDePasse:r.motDePasse,nom:r.nom,prenoms:r.prenoms,
                    civilite:r.civilite, droits:r.droits,bureauId:r.bureauId}));
                navigate('/home',{state:{page:"TableauDeBord"}});
                sessionStorage.setItem("lang","FRA");
                /* 
                console.log("aaaaaaaaaaaaaaaaa");
                console.log(r.droits) */
            }
            else
            {
                toggleDialog();
                setMessage(r.message);
            }
        })       
    }



    return ( 
        <div className="connexion-page">
            <div className="connexion">
                <center>
                    
                    {message&&visible&&<Erreur Message={message} Titre={"ERREUR"}toggleDialog={toggleDialog} />}
                    <img src={logo}  alt="" width="70%"   style={{marginBottom:"-20px"}} />
                    <div className="conn-apptitre"><center>GED-CIPRES</center></div>
                    <div className="conn-titre2">Solution Connexe de Gestion Electronique de Documents et de Courriers</div>

                    <form onSubmit={HandleSubmit} className="connexion-form">
                        <Input type="text" className="conn-form-control" value={login}
                        onChange={(e)=>Setlogin(e.target.value) } 
                        id="login" placeholder="Identifiant/ Login / Identificador" required/>
                        <Input type="password" className="conn-form-control" value={passSimple}
                        onChange={(e)=>SetPassSimple(e.target.value)}
                        id="MotDePasse" placeholder="Mot de passe" />
                        
                        <div>
                            <Button type="submit" className="btn-conn" >ME CONNECTER</Button>
                        </div>
                        
                        
                    </form>
                    <div style={{fontWeight: "bold",fontSize: "10px", color: "#AD522D", marginTop:"10px"}}>Powered By Neo-Informatique &copy; La CIPRES</div>
                </center>
            </div>
            
        </div>
        
     );
}
 
export default Connexion;
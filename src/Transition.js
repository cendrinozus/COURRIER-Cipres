import {useNavigate} from 'react-router-dom';
import loading from "./img/loading.gif";
const Transition = () => {
    const navigate=useNavigate();
    setTimeout(()=>{
        navigate('/connexion');
    },2000)

    
    return ( 
        <div className="spliter">
            <div className="Transition">
                <img src={loading}  alt="" width="100%" height="100%" />
            </div>
            
        </div>
     );
}
 
export default Transition;
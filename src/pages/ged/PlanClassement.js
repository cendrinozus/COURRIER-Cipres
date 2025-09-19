import  {useState,useEffect,useRef} from 'react';
import { Tree } from 'primereact/tree';
import { Toast } from 'primereact/toast';
import GetDataOnce from '../../dal/GetDataOnce';
import { URL_PREFIX } from '../../config/url-prefix';
import { Dialog } from 'primereact/dialog';
import Documents from './Documents';
import { ContextMenu } from 'primereact/contextmenu';
import { ProgressBar } from 'primereact/progressbar';


 
const PlanClassement = ({currentuser,visibilite,handleOnhide}) => {
    
    const cm = useRef(null);
    const toast = useRef(null);
    //const navigate=useNavigate();
    const [valeur,setValeur]=useState([]);
    const [typeDoc,setTypeDoc]=useState(null);
    const Url=URL_PREFIX+"ged/getLePlanDeClassement";
    const [visibleDocument,setVisibleDocument]=useState(false);
    const [selectedNodeKey, setSelectedNodeKey] = useState(null);
    const [UrlAffichageDocument,setUrlAffichageDocument]=useState('');
    const [loading, setLoading] = useState(true);
    

  
      
   useEffect (()=>{
        
        GetDataOnce(Url).then((r)=>{
            setValeur(r);
            setLoading(false)
        }
        );
           
    },[Url]);
    


   const onExpand = (event) => {
        event.node.icon="pi pi-folder-open";
    };

    const onCollapse = (event) => {
        event.node.icon="pi pi-folder";
    };

   const handleOnhideDocument=()=>{
    setVisibleDocument(false);
    };

    const onContextMenu = (e) => {
        if(e.node)
        {
            if(currentuser.droits.includes(e.node.data.codeDroit)) {
            setSelectedNodeKey(e.value);
            setUrlAffichageDocument(URL_PREFIX+"generic/lister?classe=ged.Document&"
            +(e.node.key.includes("_")?'parcoursEnProfondeur=1&sousTypeDocument_id='+e.node.key.split("_")[1]+'&': 'typeDocument_id='+e.node.key+"&"));
            setVisibleDocument(true);
           setTypeDoc(e.node);
            }
            else{
                toast.current.show({severity:'error', summary: 'Echec', 
                detail:'Vous n\'avez pas le profil requis pour ouvrir ce type de document !', life: 3000});
            }
        }
        cm.current.show(e.originalEvent)
    };

    const headerElement = (
        <div >
            <span style={{ float:"left",fontSize:"20px",marginLeft:'5px',fontFamily:"Courrier New",color:"#AD522D"}}>PLAN DE CLASSEMENT</span>
          
        </div>
    );
   



    return(
        <Dialog header={headerElement} visible={visibilite} style={{ width: '95%',height:'100%'}} 
        onHide={handleOnhide} position="top-center"   contentStyle={{ height: '100%' }}>
            <ContextMenu  ref={cm} /> 
            <Toast ref={toast} />
            {visibleDocument&&<Documents currentuser={currentuser} typeDoc={typeDoc} visibilite={visibleDocument} 
                handleOnhide={handleOnhideDocument} urlAffichageDocument={UrlAffichageDocument} /> }

            {loading&&<ProgressBar mode="indeterminate" style={{ height: '6px' }}></ProgressBar>}
            <div  >
                <Tree value={valeur} selectionMode="single" selectionKeys={selectedNodeKey} onSelectionChange={(e) => setSelectedNodeKey(e.value)} 
                    onExpand={onExpand} onCollapse={onCollapse} onContextMenu={onContextMenu}
                    style={{ width: '98%',height:'100%',fontFamily:'Courier New',fontWeight:'bold', border:"none"}}/>
            </div>
        </Dialog>
    ) 
     
}
 
export default PlanClassement;
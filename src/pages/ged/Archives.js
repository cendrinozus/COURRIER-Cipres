import  {useState,useEffect,useRef} from 'react';
//import {useNavigate} from 'react-router-dom';
import { Toast } from 'primereact/toast';
import { Chart } from 'primereact/chart';
import ObjetTypeDocument from "./ObjetTypeDocument";
import GetDataOnce from '../../dal/GetDataOnce';
import Documents from './Documents';
import GenericWindow from '../../dialogs/GenericWindow';
import livrerange from '../../img/livrerange.png'
import { URL_PREFIX } from '../../config/url-prefix';

const Archives = ({currentuser}) => {
    //const navigate=useNavigate();
    const toast = useRef(null);
    const [lightOptions] = useState({
        plugins: {title: {display: true,text: '                Documents par Type de document',font: {size: 16}},
        legend: {position: 'left'} }
    });
    const [lightOptionsConteneur] = useState({ plugins: {title: {display:  true,text: 'Conteneurs par Type de document',font: {size: 16}}, legend: {display: false} }});
    const [visibleDocument,setVisibleDocument]=useState(false);
    const [visibleGenericWindow,setVisibleGenericWindow]=useState(false);
    const [chartData,setChartData]=useState({labels:null,datasets:null});
    const [chartDataConteneur,setChartDataConteneur]=useState({labels:null,datasets:null});
    const [valeur,setValeur]=useState([]);
    const [typeDoc,setTypeDoc]=useState(null);
    const Url=URL_PREFIX+"generic/lister?vue=vue_ged_type_document";
    const UrlStatConteneur=URL_PREFIX+"generic/lister?vue=vue_ged_stat_conteneur";
    const [UrlAffichageDocument,setUrlAffichageDocument]=useState('');
    
   
    


    useEffect (()=>{
        GetDataOnce(Url).then((r)=>{
            let  leslabels=[];
            let datas=[];
            let backColors=[];
            setValeur(r.data);
            for(var lab in r.data)
            {
                leslabels.push(r.data[lab].code);
                datas.push(r.data[lab].incrementDocument);
                backColors.push('#'+Math.floor(Math.random()*16777215).toString(16));
            } 
            setChartData({labels:leslabels,datasets:[{data:datas,
                backgroundColor:backColors,}]})
        }
        );
           
    },[Url]);

    useEffect(() => {
        GetDataOnce(UrlStatConteneur).then((r)=>{
            let  leslabels=[];
            let datas=[];
            let backColors=[];
            for(var lab in r.data)
            {
                leslabels.push(r.data[lab].code);
                datas.push(r.data[lab].total);
                backColors.push('#'+Math.floor(Math.random()*16777215).toString(16));
            } 
            setChartDataConteneur({labels:leslabels,datasets:[{data:datas,
                backgroundColor:backColors,}]})
          }
        );
    
      }, [UrlStatConteneur]);
    
    const handleTypeDocOnclick=(typeDoc)=>{ 
       setUrlAffichageDocument(URL_PREFIX+"generic/lister?classe=ged.Document&"+(typeDoc.code==='*'?'': 'typeDocument_id='+typeDoc.id+"&"))
        if(typeDoc.codeDroit==='D1'){
            if(currentuser.droits.includes(typeDoc.codeDroit)) {
                setTypeDoc(typeDoc) ;    
                setVisibleDocument(true);
            }
        }else{
            if(currentuser.droits.includes(typeDoc.codeDroitConsultation)) {
                setTypeDoc(typeDoc) ;    
                setVisibleDocument(true);
            }
            else{
                toast.current.show({severity:'error', summary: 'Echec', 
                detail:'Vous n\'avez pas le profil requis pour ouvrir ce type de document !', life: 3000});
            }
        }
    }
    const handleNewDocOnclick=(typeDoc)=>{
        if(currentuser.droits.includes(typeDoc.codeDroitEnregistrement)) {
            setTypeDoc(typeDoc) ;    
            setVisibleGenericWindow(true);
        }
        else{
            toast.current.show({severity:'error', summary: 'Echec', 
            detail:'Vous n\'avez pas le profil requis pour enregistrer ce type de document !', life: 3000});
        }
    }
    const handleOnhideDocument=()=>{
        setVisibleDocument(false);
    }
    const handleOnhideGenericWindow=()=>{
    setVisibleGenericWindow(false);
    }



    return ( 
        <div>
            <Toast ref={toast} />
            {visibleDocument&&<Documents currentuser={currentuser} typeDoc={typeDoc} visibilite={visibleDocument} 
                handleOnhide={handleOnhideDocument} urlAffichageDocument={UrlAffichageDocument} />}
            {visibleGenericWindow&&<GenericWindow  header={"ENREGISTREMENT DE DOCUMENT DU TYPE -"+typeDoc.nom} visibilite={visibleGenericWindow}  id={typeDoc} modeFormulaire=""
                handleOnhide={handleOnhideGenericWindow} typeform="New-Document"  currentuser={currentuser} styleWindow={{ width: '90%'}}/>}

            <div className='contenur-type-document' >
                {valeur.map((typeDoc)=>(
                   /*  currentuser.droits.includes(typeDoc.codeDroit)
                    && */
                    <div key={typeDoc.code}>
                        <ObjetTypeDocument  typeDoc={typeDoc} handleTypeDocOnclick={handleTypeDocOnclick}
                        handleNewDocOnclick={handleNewDocOnclick}/>
                    </div>
                )
                )}

                <div  style={{ width:'100%',height:'90px',clear:'both', marginLeft:'auto',marginRight:'auto'}}> </div>
                <div  style={{width:'80%'}}>
                    <Chart type="bar" data={chartDataConteneur} options={lightOptionsConteneur} style={{width:'100%'}} />
                </div>
            </div>
            <div className='contenur-chart'>
                <div style={{width:'100%'}}>
                    <img src={livrerange}  alt="" width="47%" height="210px" />
                    <img src={livrerange}  alt="" width="47%" height="210px" />
                </div>
                <div  style={{ width:'100%',height:'90px',clear:'both', marginLeft:'auto',marginRight:'auto'}}> </div>
                <div style={{marginTop:"5px",width:"80%"}}>
                    <Chart type="pie" data={chartData} options={lightOptions} style={{ position: 'relative', width: '90%' }} />
                </div>
                
            </div>
            

            
        </div>
     );
}
 
export default Archives;
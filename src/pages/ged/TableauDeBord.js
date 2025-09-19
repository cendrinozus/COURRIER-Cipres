
import React, { useState } from 'react';
import AffichageCourrierWindow from '../../dialogs/AffichageCourrierWindow';
import GetDataOnce from '../../dal/GetDataOnce';
import { URL_PREFIX } from '../../config/url-prefix';

const TableauDeBord = ({currentuser,statistiques,handleStat}) => { 
 
    const [visibleAffichageCourrierWindow,setVisibleAffichageCourrierWindow]=useState(false);
    const [titreFenetre,setTitreFenetre]=useState("");
    const [typeForm,setTypeForm]=useState("ArriveeExterne");
    const [courrierData, setCourrierData] = useState([]);
    
    const champfilterglobalArrivee=['expire','reference', 'objet','dateCourrier','expediteur'];
    const colonnesArrivee=[{field: 'id', header: 'ID',style:{minWidth:'1%'}},
    {field: 'reference', header: 'Référence',style:{minWidth:'12%'}},
    {field: 'dateCourrier', header: 'Date courrier',style:{minWidth:'15%'}},
    {field: 'expediteur', header: 'Expéditeur',style:{minWidth:'30%'}},
    {field: 'objet', header: 'Objet',style:{minWidth:'26%'}},
    {field: 'dateEcheance', header: 'Echéance',style:{minWidth:'10%'}},
    {field: 'expire', header: 'Expire Dans',style:{minWidth:'13%'}}
    ];

    const champfilterglobalDepart=['expire','reference', 'objet','dateCourrier','destinataire'];
    const colonnesDepart=[{field: 'id', header: 'ID',style:{minWidth:'1%'}},
    {field: 'reference', header: 'N° référence',style:{minWidth:'21%'}},
    {field: 'dateCourrier', header: 'Date courrier',style:{minWidth:'10%'}},
    {field: 'destinataire', header: 'Destinataire',style:{minWidth:'30%'}},
    {field: 'objet', header: 'Objet',style:{minWidth:'20%'}},
    {field: 'dateEcheance', header: 'Echéance',style:{minWidth:'10%'}},
    {field: 'expire', header: 'Expire Dans',style:{minWidth:'13%'}},
    ];


    const handleArriveOnclick=()=>{
        GetDataOnce(URL_PREFIX+'generic/lister?classe=gec.CourrierArrivee&lesConcernes=navrcf-'+currentuser.id+'-').then((rCa)=>{setCourrierData(rCa.data);});
        setTypeForm('MesArriveeTB');
        setTitreFenetre("TOUS MES COURRIERS ARRIVEE");
        setVisibleAffichageCourrierWindow(true);
      };

    const handleDepartOnclick=()=>{
        GetDataOnce(URL_PREFIX+'generic/lister?classe=gec.CourrierDepart&lesConcernes=navrcf-'+currentuser.id+'-').then((rCa)=>{setCourrierData(rCa.data);});
        setTypeForm('MesDepartTB');
        setTitreFenetre("TOUS MES COURRIERS DEPART");
        setVisibleAffichageCourrierWindow(true);
      };
    const handleArriveNOnLuOnclick=()=>{
        GetDataOnce(URL_PREFIX+'gec/getMesCourriersNonLu?classe=gec.CourrierArrivee&idUtilisateur='+currentuser.id).then((rCa)=>{setCourrierData(rCa.data);});
        setTypeForm('MesArriveeNonLuTB');
        setTitreFenetre("TOUS MES COURRIERS ARRIVEE NON LUS");
        setVisibleAffichageCourrierWindow(true);
      };
    const handleDepartNOnLuOnclick=()=>{
        GetDataOnce(URL_PREFIX+'gec/getMesCourriersNonLu?classe=gec.CourrierDepart&idUtilisateur='+currentuser.id).then((rCa)=>{setCourrierData(rCa.data);});
        setTypeForm('MesDepartNonLuTB');
        setTitreFenetre("TOUS MES COURRIERS DEPART NON LUS");
        setVisibleAffichageCourrierWindow(true);
      };

    const handleArriveTraiteOnclick=()=>{
        GetDataOnce(URL_PREFIX+'gec/getMesCourriersTraite?classe=gec.CourrierArrivee&idUtilisateur='+currentuser.id).then((rCa)=>{setCourrierData(rCa.data);});
        setTypeForm('MesArriveeTraiteTB');
        setTitreFenetre("TOUS MES COURRIERS ARRIVEE TRAITES");
        setVisibleAffichageCourrierWindow(true);
      };

    const handleDepartTraiteOnclick=()=>{
        GetDataOnce(URL_PREFIX+'gec/getMesCourriersTraite?classe=gec.CourrierDepart&idUtilisateur='+currentuser.id).then((rCa)=>{setCourrierData(rCa.data);});
        setTypeForm('MesDepartTraiteTB');
        setTitreFenetre("TOUS MES COURRIERS DEPART TRAITES");
        setVisibleAffichageCourrierWindow(true);
      };
    const handleArriveUrgentOnclick=()=>{
        GetDataOnce(URL_PREFIX+'gec/getMesCourriersUrgent?classe=gec.CourrierArrivee&idUtilisateur='+currentuser.id).then((rCa)=>{setCourrierData(rCa.data);});
        setTypeForm('MesArriveeUrgentTB');
        setTitreFenetre("TOUS MES COURRIERS ARRIVEE URGENTS");
        setVisibleAffichageCourrierWindow(true);
      };

    const handleDepartUrgentOnclick=()=>{
        GetDataOnce(URL_PREFIX+'gec/getMesCourriersUrgent?classe=gec.CourrierDepart&idUtilisateur='+currentuser.id).then((rCa)=>{setCourrierData(rCa.data);});
        setTypeForm('MesDepartUrgentTB');
        setTitreFenetre("TOUS MES COURRIERS DEPART URGENTS");
        setVisibleAffichageCourrierWindow(true);
      };


    const handleOnhideAffichageCourrierWindow=()=>{
        setVisibleAffichageCourrierWindow(false);
      };


    return ( 
        <div>
           {visibleAffichageCourrierWindow&&<AffichageCourrierWindow handleOnhide={handleOnhideAffichageCourrierWindow} 
           header={titreFenetre} visibilite={visibleAffichageCourrierWindow} currentuser={currentuser} data={courrierData} 
        colonnes={typeForm.startsWith("MesArrivee")?colonnesArrivee:colonnesDepart} typeForm={typeForm} 
        champfilterglobal={typeForm.startsWith("MesArrivee")?champfilterglobalArrivee:champfilterglobalDepart}  handleStat={handleStat} />}

            <div style={{width:'98%',marginLeft:'auto',marginRight:'auto',backgroundColor:"azure"}}>
                <div className="appTitre">TABLEAU DE BORD-STATISTIQUES</div>
                <div style={{width:'100%',marginTop:"10px",fontFamily:"Rockwell",float:"left"}}>
                    <div className='stat-vert ' style={{cursor: 'pointer'}} onClick={()=>handleArriveOnclick()}>
                        <div style={{width:'100%',display:"table-cell",verticalAlign:'middle'}}>
                            <div style={{width:'100%',fontSize:"50px"}}>{statistiques.statMesCourrierArrivees}</div>
                            <div style={{width:'100%',fontSize:"13px"}}>COURRIERS-ARRIVEE</div> 
                        </div>
                    </div>
                    <div className='stat-orange ' style={{cursor: 'pointer'}} onClick={()=>handleArriveNOnLuOnclick()}>
                        <div style={{width:'100%',display:"table-cell",verticalAlign:'middle'}}>
                            <div style={{width:'100%',fontSize:"50px"}}>{statistiques.statMesCourrierArriveesNonLu}</div>
                            <div style={{width:'100%',fontSize:"13px"}}>COURRIERS-ARRIVEE NON LUS</div> 
                        </div>
                    </div>
                    <div className='stat-bois ' style={{cursor: 'pointer'}} onClick={()=>handleArriveTraiteOnclick()}>
                        <div style={{width:'100%',display:"table-cell",verticalAlign:'middle'}}>
                            <div style={{width:'100%',fontSize:"50px"}}>{statistiques.statMesCourrierArriveesTraite}</div>
                            <div style={{width:'100%',fontSize:"13px"}}>COURRIERS-ARRIVEE TRAITES</div> 
                        </div>
                    </div>
                    <div className='stat-rouge ' style={{cursor: 'pointer'}} onClick={()=>handleArriveUrgentOnclick()}>
                        <div style={{width:'100%',display:"table-cell",verticalAlign:'middle'}}>
                            <div style={{width:'100%',fontSize:"50px"}}>{statistiques.statMesCourrierArriveesUrgent}</div>
                            <div style={{width:'100%',fontSize:"13px"}}>COURRIERS-ARRIVEE URGENTS</div> 
                        </div>
                    </div>
                </div>


                <div style={{width:'100%',float:'left',marginTop:"30px",fontFamily:"Rockwell"}}>
                    <div className='stat-vert ' style={{cursor: 'pointer'}} onClick={()=>handleDepartOnclick()}>
                        <div style={{width:'100%',display:"table-cell",verticalAlign:'middle'}}>
                            <div style={{width:'100%',fontSize:"50px"}}>{statistiques.statMesCourrierDeparts}</div>
                            <div style={{width:'100%',fontSize:"13px"}}>COURRIERS-DEPART</div> 
                        </div>
                    </div>
                    <div className='stat-orange ' style={{cursor: 'pointer'}} onClick={()=>handleDepartNOnLuOnclick()}>
                        <div style={{width:'100%',display:"table-cell",verticalAlign:'middle'}}>
                            <div style={{width:'100%',fontSize:"50px"}}>{statistiques.statMesCourrierDepartsNonLu}</div>
                            <div style={{width:'100%',fontSize:"13px"}}>COURRIERS-DEPART NON LUS</div> 
                        </div>
                    </div>
                    <div className='stat-bois ' style={{cursor: 'pointer'}} onClick={()=>handleDepartTraiteOnclick()}>
                        <div style={{width:'100%',display:"table-cell",verticalAlign:'middle'}}>
                            <div style={{width:'100%',fontSize:"50px"}}>{statistiques.statMesCourrierDepartsTraite}</div>
                            <div style={{width:'100%',fontSize:"13px"}}>COURRIERS-DEPART TRAITES</div> 
                        </div>
                    </div>
                    <div className='stat-rouge ' style={{cursor: 'pointer'}} onClick={()=>handleDepartUrgentOnclick()}>
                        <div style={{width:'100%',display:"table-cell",verticalAlign:'middle'}}>
                            <div style={{width:'100%',fontSize:"50px"}}>{statistiques.statMesCourrierDepartsUrgent}</div>
                            <div style={{width:'100%',fontSize:"13px"}}>COURRIERS-DEPART URGENTS</div> 
                        </div>
                    </div>

                </div>

            </div>        
        </div>
     );
}
 
export default TableauDeBord;
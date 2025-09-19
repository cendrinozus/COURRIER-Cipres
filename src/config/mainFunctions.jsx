
import { Button } from 'primereact/button';

export const capitalizeFirstLetter=(string) =>{
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export const  ToMysqlDate=(date)=>{
  return date.toISOString().slice(0, 10).replace("T", " ");
}

export const  ToMysqlDateTime=(date)=>{
  return date.toISOString().slice(0, 19).replace("T", " ");
}

export const  recupIds=(Rows)=>{
  let ids="";
  Rows.forEach(element => {
    ids+=element.id.toString()+',';
  });
  return ids.slice(0, -1);
}

export const TransformDate=(ladate)=>{
  if(ladate){
    const [day, month, year] = ladate.split('/');
    return [year, month, day].join('/');
  }
  return null;
}

export const confirmDialog = (toast,Message,toggleDialog,typeConfirme) => {
  toast.current.clear();
  toast.current.show({
        severity: 'warn',
        sticky: true,
        content: (
            <div className="flex flex-column align-items-center" style={{ flex: '1' }}>
                <div className="text-center">
                    <i className="pi pi-exclamation-triangle" style={{ fontSize: '3rem' }}></i>
                    <div className="font-bold text-xl my-3">{Message}</div>
                </div>
                <div className="flex gap-2">
                    <Button severity="success" label="Oui" onClick={()=>toggleDialog('oui',typeConfirme)}></Button>
                    <Button severity="secondary" label="Non" onClick={()=>toggleDialog('non',typeConfirme)}></Button>
                </div>
            </div>
        )
    });
}

export const confirmDialogData = (toast,Message,toggleDialog,typeConfirme,data) => {
  toast.current.clear();
  toast.current.show({
        severity: 'warn',
        sticky: true,
        content: (
            <div className="flex flex-column align-items-center" style={{ flex: '1' }}>
                <div className="text-center">
                    <i className="pi pi-exclamation-triangle" style={{ fontSize: '3rem' }}></i>
                    <div className="font-bold text-xl my-3">{Message}</div>
                </div>
                <div className="flex gap-2">
                    <Button severity="success" label="Oui" onClick={()=>toggleDialog('oui',typeConfirme,data)}></Button>
                    <Button severity="secondary" label="Non" onClick={()=>toggleDialog('non',typeConfirme,data)}></Button>
                </div>
            </div>
        )
    });
}
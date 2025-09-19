import { Dialog } from 'primereact/dialog';
import { QRCode } from "@progress/kendo-react-barcodes";

const HtmlTypeWindow = ({header,visibilite,handleOnhide,html}) => { 
   const qrCode=html.split('###');
  
    return (  
    <Dialog header={header}  visible={visibilite} style={{ width: '80%',height:'80%'}} 
        onHide={handleOnhide} position="center">
        <div  dangerouslySetInnerHTML={{ __html:  qrCode[0] }} style={{ width: '60%',float:'left', textAlign:"left"}} />
        <div style={{ width: '30%',float:'right'}} >
            {qrCode.length>1&&<QRCode value={qrCode[1]} errorCorrection="H" color="#166a83" />}
        </div>
       
        
        
    </Dialog>
    );
}
 
export default HtmlTypeWindow;
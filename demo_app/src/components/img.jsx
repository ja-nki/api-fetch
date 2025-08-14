import { useState } from "react"
import { useAccordionButton } from "react-bootstrap";
function Image(){
    

        const [source,setSrc]=useState("https://tse3.mm.bing.net/th?id=OIP.tFd5WO3eNxBHj7f43MgEtAHaGu&pid=Api&P=0&h=180");
        const [count,setCount]=useState(0);
        const img1="https://tse3.mm.bing.net/th?id=OIP.tFd5WO3eNxBHj7f43MgEtAHaGu&pid=Api&P=0&h=180";
        const img2="https://tse4.mm.bing.net/th?id=OIP.gMp01haOcNe7HeokyFjESQHaHa&pid=Api&P=0&h=180";
    

     handleClick(){
        setCount(count+1);
        if(count%2===0){
           setSrc(img2);
        }
        else{
            setSrc(img1);
        }
     }
    return(
        <>
        <img src={source}/>
        <button type="button" onClick={()=>handleClick()} className="btn btn-primary">Click</button>
        </>
    )
}
export default Image
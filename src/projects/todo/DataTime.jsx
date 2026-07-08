import { useState } from "react";

export const TodoDate = () =>{
const [dataTime , setDataTime] = useState("");
    //time and date
    setInterval(() => {
        
        const now = new Date();
        const formatedDate = now.toLocaleDateString();
        const formatedTime = now.toLocaleTimeString();

        setDataTime(`${formatedDate} - ${formatedTime}`)
    }, 1000);
    return(
        <h2 className="text-center">{dataTime}</h2>
    )
}
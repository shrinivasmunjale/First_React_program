import { useState } from "react"

export const Toggle = () =>{


    const[isOn , setisOn] = useState(false);

    const handalswich = () =>{
        setisOn(!isOn)
    }
    return(

    <div onClick={handalswich}> 
        <div className="swich">
            <span>{isOn ? "on ": "off"}</span> </div>
    </div>
    )

}
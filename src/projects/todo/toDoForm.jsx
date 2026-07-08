import { useState } from "react";

export const TodoForm = ({onAddTodo}) =>{
     const [inputvalue , setInputvale] = useState("");

    const handleInputChange = (value)=>{
        setInputvale(value);
      
    }

    const handleFormSubmit = (event) =>{
        event.preventDefault();
        onAddTodo(inputvalue);
         setInputvale("");
    }

    return(
         <section className="">
                        <form onSubmit={handleFormSubmit}> 
                            <div className="flex gap-10 justify-center p-10 ">
                            <div className="">
                                <input type="text" placeholder="Enter Task" className="rounded-lg border-1 bg-gray-200 text-center h-10" 
                                value={inputvalue} 
                                onChange={(event)=> handleInputChange(event.target.value)}></input>
                            </div>
                            <div>
                                <button type="submit" className="bg-blue-600 rounded-lg px-3 py-2 "><span className="text-white px-1 hover-bg-blue-900">Add</span></button>
                            </div>
                            </div>
                        </form>
                    </section>
    )
}
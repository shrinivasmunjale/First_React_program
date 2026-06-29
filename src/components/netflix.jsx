
import netfixData from "../api/netlix.json"
import NetflixCard from "./netflixCard";


const netflix = () => {
  

  return (

    <ul className="grid grid-cols-1 gap-2 md:grid-cols-4">
        {
            netfixData.map((currData) =>{
                return (
                  <NetflixCard key={currData.id} currData={currData}   /> 
    )})
     }

       
    </ul>


  );
};

export default netflix;


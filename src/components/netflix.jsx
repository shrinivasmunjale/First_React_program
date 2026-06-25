
import netfixData from "../api/netlix.json"
import NetflixCard from "./netflixCard";


const netflix = () => {
  

  return (

    <ul>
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


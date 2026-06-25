const NetflixCard = (props) =>{

   

    return(
    <li>
        <div>
        <img src={props.currData.img_url} width="40%" height="20%"/>
        </div>
     <h1>Name: {props.currData.name}</h1>
     <h2>Rating :{props.currData.rating}</h2>
     <p>description:{props.currData.description}</p>
     <p>cast: {props.currData.cast}</p>
     <h3>genre: {props.currData.genre}</h3>
     <a href={props.currData.watch_url}>Watch now</a>
    </li>
)}

export default NetflixCard;
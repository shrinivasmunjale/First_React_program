const NetflixCard = (props) =>{

   
    const {currData} = props;
    return(
     <li className="card">
      <div>
        <img className="img" src={currData.img_url} width="40%" height="20%" />
      </div>

      <h1>Name: {currData.name}</h1>
      <h2>Rating: <span className={currData.rating >= 8.5 ? "super_hit":"avarage"}>{currData.rating}</span></h2>
      {/* <p>Description: {currData.description}</p> */}
       <p className="text-2xl font-bold black-500">Description: {currData.description}</p>
      <p>Cast: {currData.cast}</p>
      <h3>Genre: {currData.genre}</h3>

      <a href={currData.watch_url} target="_blank">
       <span className={currData.rating >= 8.5 ? "super_hit":"avarage"}> Watch Now </span>
      </a>
    </li>
)}

export default NetflixCard;
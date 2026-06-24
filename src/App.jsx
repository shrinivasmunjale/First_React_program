

import { useState } from 'react'


function App() {
  

  return (
    <div>
      <Movies/>
      <Movies/>
       <Movies/>
      <Movies/>
      </div>
    
  )
}

const Movies = () => {
  return (
     <div>
      <div>
        <img src="/ing.png" width="50%" height="40%"/>
      </div>
     <h1> Deol Band 2</h1>
     <h2>Rating: 9.5</h2>
     <p>Deool Band 2 is a 2026 Indian Marathi-language devotional drama film written and directed by Pravin Tarde. Serving as the sequel to the highly successful 2015 movie Deool Band, it focuses on the struggles of Indian farmers while exploring themes of spirituality, science, and faith</p>
    </div>

  );
};

export default App

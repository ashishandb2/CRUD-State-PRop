
import { useState } from "react";


function State() {
  const [ count, setCount ] = useState(0);
  const [ hide, setHide ] = useState(true);
  const [ name , setName ] = useState('');
  return (
<div style={{tetAlign: "Center", marginTop : "50px"}}>
  <h1>
    {count}
  </h1>
  <button onClick={()=> setCount(count + 1 )}>
 Increase
  </button>
<button onClick={()=> setCount(count -1 ) }>
Decrease
</button>
<button onClick={()=> setCount(0)}>Reset</button>
<button onClick={() => setCount(count + 0.5)}>Multipier</button>
<button onClick={() => setHide(!hide)}>Ashish</button>

<input onChange={(e)=> setName(e.target.value)}></input>
<h1>{name}</h1>

{hide && <h1>Hello Ashish</h1>}
</div>
  );
}

export default State;

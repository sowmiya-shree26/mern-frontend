import React from 'react';
import { useState } from 'react';
const State = () => {
    const [count, setCount] = useState(0);
    //thumbsup button to increment and thumbsdown button to decrement the count value 
  return (
    <div>
      <h2>UseState Example</h2>
      <h2>Count: {count}</h2>
      <button onClick={()=>setCount(prev=>prev+1)}> Increment</button>
      <button onClick={()=>setCount(prev=>prev-1)}> Decrement</button>
    </div>
  );
};

export default State;
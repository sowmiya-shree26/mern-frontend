import React from 'react';
import Child from './Child.jsx';

const Parent = () => {
    const sendData =(data)=>{
        console.log("Data received from child",data)
    }
  return (
    <div>
      <h2>Parent</h2>
      <Child send={sendData} />
    </div>
  );
};

export default Parent;
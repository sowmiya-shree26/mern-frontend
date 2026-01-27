import React from 'react';
import Profile from '../components/Profile.jsx';
import State from '../hooks/State.jsx';
import Parent from '../components/Parent.jsx';
import Form from '../hooks/Form.jsx';

const Home = () => {
  return (
    <div>
     <Form />
      <Parent />
      <State />
      <Profile
        name="suba"
        age={20}
        skills={["html", "css", "js", "react"]}
      /> 
    </div>
  );
};

export default Home;

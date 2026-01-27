import React  from 'react';
const Profile = ({name,age,skills}) => {
  return (
    <div>
        <h2>Profile of {name} age {age} years old</h2>
        <ul>{skills.map((skill,index) => (
            <li key={index}>{skill}</li>
        ))}
        </ul>
    </div>
  );
};

export default Profile;
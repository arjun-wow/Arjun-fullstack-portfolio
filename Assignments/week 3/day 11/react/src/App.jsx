import React from 'react';


function AboutMe(props) {
  
  return (
    <div style={{ border: '2px solid #61DAFB', borderRadius: '10px', padding: '20px', backgroundColor: '#282c34', color: 'white' }}>
      <h2>Hello, my name is {props.name}.</h2>
      <p>I am {props.age} years old.</p>
      <p>My favorite hobby is {props.hobby}. I enjoy building new things and solving problems.</p>
    </div>
  );
}


function App() {
  return (
    <div style={{ padding: '50px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>My First React App</h1>
      
      {"helloooooo"}
      <AboutMe name="Arjun U" age={24} hobby="coding" />
    </div>
  );
}

export default App;
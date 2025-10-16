import React from 'react';
import UserCard from './UserCard';

function App() {
  return (
    <div className="App">
      <h1 style={{
        textAlign: 'center',
        color: '#333',
        marginTop: '20px',
        fontFamily: 'Arial, sans-serif'
      }}>
        User Profile Cards
      </h1>
      
      <UserCard 
        name="John Doe" 
        age={28} 
        bio="Software engineer passionate about web development and creating amazing user experiences."
      />
      
      <UserCard 
        name="Jane Smith" 
        age={32} 
        bio="UX designer with 10 years of experience crafting intuitive and beautiful interfaces."
      />
      
      <UserCard 
        name="Alex Johnson" 
        age={25} 
        bio="Full-stack developer who loves solving complex problems and learning new technologies."
      />
    </div>
  );
}

export default App;

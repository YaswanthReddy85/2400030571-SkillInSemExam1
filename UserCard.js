import React from 'react';

const UserCard = ({ name, age, bio }) => {
  const cardStyle = {
    border: '2px solid #ddd',
    borderRadius: '10px',
    padding: '20px',
    maxWidth: '400px',
    margin: '20px auto',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    backgroundColor: '#ffffff',
    fontFamily: 'Arial, sans-serif'
  };

  const nameStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '10px'
  };

  const ageStyle = {
    fontSize: '18px',
    color: '#666',
    marginBottom: '15px'
  };

  const bioStyle = {
    fontSize: '16px',
    color: '#555',
    lineHeight: '1.6'
  };

  return (
    <div style={cardStyle}>
      <h2 style={nameStyle}>{name}</h2>
      <p style={ageStyle}>Age: {age}</p>
      <p style={bioStyle}>{bio}</p>
    </div>
  );
};

export default UserCard;

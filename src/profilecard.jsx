import React, { useState } from 'react';


function Profile(props) {
  const cardStyle = {
    border: '1px solid #e1dcdcff',
    padding: '10px',
    margin: '10px',
    width: '320px',
    boxShadow: '2px 2px 12px #aaa',
    backgroundColor: '#faf2eaff',
    textAlign: 'left',
    minHeight: '380px',
    position: 'relative',
    fontSize: '18px'
  };

  const imageStyle = {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    objectFit: 'cover',
    display: 'block',
    margin: '10px auto'
  };

  const btnStyle = {
    padding: '8px 16px',
    backgroundColor: '#c6c8f1ff',
    color: '#0e0e0eff',
    border: 'lie',
    borderColor: '#c6c7e3ff',
    borderRadius: '4px',
    cursor: 'pointer',
    marginTop: '10px',
    fontSize: '18px',
    position: 'absolute',
    bottom: '16px',
    right: '16px'
  };

  const [liked, setLiked] = useState(false);

  return (
    <div style={cardStyle}>
      <img src={props.image} alt={props.name} style={imageStyle} />
      <h2 style={{ textAlign: 'center' }}>{props.name}</h2>
      <p><strong>Age:</strong> {props.age}</p>
      <p>{props.bio}</p>
      <button style={btnStyle} onClick={() => setLiked(!liked)}>
        {liked ? '❤️Liked' : '🤍Like'}
      </button>
    </div>
  );
}

export default Profile;
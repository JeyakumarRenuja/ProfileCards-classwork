import React from 'react';
import Profile from './profilecard.jsx';
import './App.css';
import img1 from './images/img1.png';
import img2 from './images/img2.png';
import img3 from './images/img3.jpeg';
import img4 from './images/img4.jpg';
import img5 from './images/img5.jpeg';
import img6 from './images/img6.jpg';
import img7 from './images/img7.jpg';
import img8 from './images/img8.jpg';
import img9 from './images/img9.jpeg';
import img10 from './images/img10.jpeg'; 
import img11 from './images/img11.jpg';
import img12 from './images/img12.jpg'; 

  

function App() {
  const profiles = [
    {
      name: 'Aditya Malhotra',
      age: 22,
      bio:
        'I am a software engineer with a passion for developing innovative programs that expedite the effectiveness of organizational success.',
      image: img1
    },
    {
      name: 'Arjun Patel',
      age: 28,
      bio:
        'Avid traveler and photographer. Love to explore new cultures and capture moments through my lens.',
      image: img2
    },
    {
      name: 'Vivan Shah',
      age: 25,
      bio:
        'Fitness enthusiast and nutrition expert. Dedicated to helping others achieve their health goals.',
      image: img3
    },
    {
      name: 'Siddharth Joshi',
      age: 30,
      bio:
        'Creative designer with a knack for turning ideas into visually appealing designs. Passionate about art and aesthetics.',
      image: img4
    },
    {
      name: 'Manav Bansal',
      age: 27,
      bio:
        'Marketing specialist with a focus on digital strategies. Experienced in social media management and content creation.',
      image: img5
    },
    {
      name: 'Isha Varma',
      age: 24,
      bio:
        'Environmental activist and sustainability advocate. Committed to promoting eco-friendly practices and raising awareness about climate change.',
      image: img6
    },
    {
      name: 'Anika Sharma',
      age: 29,
      bio:
        'Tech enthusiast and software developer. Passionate about coding and building applications that solve real-world problems.',
      image: img7
    },
    {
      name: 'Rohan Varman',
      age: 26,
      bio:
        'Food lover and culinary explorer. Enjoys trying out new recipes and discovering unique flavors from around the world.',
      image: img8
    },
    {
      name: 'Riya Kapoor',
      age: 23,
      bio:
        'Music aficionado and aspiring musician. Loves attending concerts and creating original compositions.',
      image: img9
    },
    {
      name: 'Ivy Singh',
      age: 31,
      bio:
        'Entrepreneur and business strategist. Focused on building startups that drive innovation and growth in various industries.',
      image: img10
    },

    {
      name: 'Neha Gupta',
      age: 24,
      bio:
        'Backend Developer with expertise in database management and server-side logic. Enjoys optimizing performance and scalability of applications.',
      image: img11
    },
    {
      name: 'Kabir Mehta',
      age: 28,
      bio:
        'Mobile Application Developer with a passion for creating user-friendly and efficient apps. Enjoys staying updated with the latest tech trends.',
      image: img12
    }
  ];

const containerStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '50px',
  padding: '10px'
};


  return (
    <div className="App" style={{ padding: '35px', textAlign: 'center' }}>
      <h1 style={{ textAlign: 'center' }}><strong>Profile Cards</strong></h1>
      <div style={containerStyle}>
        {profiles.map((p, i) => (
          <Profile key={i} {...p} />
        ))}
      </div>
    </div>
  );
}

export default App;

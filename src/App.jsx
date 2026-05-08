import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [subject, setSubject] = useState('');
  const [hours, setHours] = useState('');
  const [list, setList] = useState([]);

  // 1. Local Storage se data load karna (jab app start ho)
  useEffect(() => {
    const savedData = localStorage.getItem('studyPlanner');
    if (savedData) {
      setList(JSON.parse(savedData));
    }
  }, []);

  // 2. Jab bhi list change ho, Local Storage update karna
  useEffect(() => {
    localStorage.setItem('studyPlanner', JSON.stringify(list));
  }, [list]);

  const addSubject = () => {
    if (subject && hours) {
      setList([...list, { name: subject, time: parseInt(hours) }]);
      setSubject('');
      setHours('');
    }
  };

  const updateHours = (index, delta) => {
    const newList = [...list];
    const updatedTime = newList[index].time + delta;
    
    // Time 0 se niche nahi jaana chahiye
    if (updatedTime >= 0) {
      newList[index].time = updatedTime;
      setList(newList);
    }
  };

  return (
    <div className="container">
      <h1>Geekster Education Planner</h1>
      
      <div className="input-group">
        <input 
          type="text" 
          placeholder="Subject" 
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <input 
          type="number" 
          placeholder="Hours" 
          value={hours}
          onChange={(e) => setHours(e.target.value)}
        />
        <button onClick={addSubject} className="add-btn">Add</button>
      </div>

      <div className="list-container">
        {list.map((item, index) => (
          <div key={index} className="list-item">
            <span>{item.name} - {item.time} hours</span>
            <div className="controls">
              <button onClick={() => updateHours(index, 1)} className="plus-btn">+</button>
              <button onClick={() => updateHours(index, -1)} className="minus-btn">-</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
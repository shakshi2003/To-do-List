import React,{ useState } from 'react';
import './App.css';

function App() {
  const [task,setTask]=useState("");
  const [tasks, setTasks]=useState([]);

  const addTask=()=>{
    if(task.trim()==="") return;
    setTasks([...tasks,task]);
    setTask("");
  };

  const deleteTask=(index)=>{
    setTasks(tasks.filter((_,i) => (i!==index)))
  }
  return (
    <div className="App">
      <h2>TO-DO LIST</h2>
      <label htmlFor="task">Enter Your TODO Task:</label>
      <input
      id="task"
      type="text"
      value={task}
      placeholder="enter task"
      onChange={(e)=>setTask(e.target.value)}/>
      <button onClick={addTask}>ADD</button>

      <ul>
        {tasks.map((t,i) =>(
          <li key={i}>{t} <button onClick={()=>deleteTask(i)}>DELETE</button></li>
        ))}
      </ul>
    </div>
  );
}

export default App;

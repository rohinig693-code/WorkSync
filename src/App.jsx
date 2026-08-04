import React, { useEffect, useState } from 'react'
import Workform from './Components/Workform'
import Worklist from './Components/Worklist'
import Progresstracker from './Components/Progresstracker'



export default function App() {
  const [tasks, setTasks] = useState(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});
 useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
  const addTask = (task) => {
    setTasks([...tasks,task])

  }
  
  const updateTask = (updatedTask, index) => {
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    setTasks(newtask);
  }
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i != index ))
  }

  const clearTasks = () => {
    setTasks([]);
  }
  return (
  <div className="work-box">

  <div className="title">
    <h1>Work Sync</h1>
    <p>The Friendly Task Manager</p>
  </div>
      <div className='work-box'><h3><Workform addTask={addTask}/>
      <Worklist tasks = {tasks} 
       updateTask = {updateTask} 
       deleteTask = {deleteTask}/></h3>
      <Progresstracker tasks = {tasks}/>
      {tasks.length>0 && (<button className='clear-btn'
      onClick={clearTasks}>clear All Tasks</button>)}
      </div>
    </div>
  )
}

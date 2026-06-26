import React, { useEffect, useState } from 'react'
import Workform from './Components/Workform'
import Worklist from './Components/Worklist'
import Progresstracker from './Components/Progresstracker'



export default function App() {
  const[tasks, setTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  });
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
    <div>
      <h1>WorkSync</h1>
      <h4><i>The friendly Task Manager</i></h4>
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

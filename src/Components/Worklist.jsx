import React from 'react'

export default function TaskList({tasks, updateTask, deleteTask}) {
    const toggleComplete = (index)=>{
        const updatedTask = {...tasks[index], completed: !tasks[index].completed};
        updateTask(updatedTask, index);
    }
  return (
    <ul className='task-list'>
        {tasks.map((task, index)=>(
            <li className={`task-card ${task.completed ? "completed" : ""}`}>

<div className="task-info">

<h3>{task.text}</h3>

<span>{task.priority}</span>

<span>{task.category}</span>

</div>

<div className="actions">

<button onClick={()=>toggleComplete(index)}>
{task.completed ? "Undo" : "Complete"}
</button>

<button onClick={()=>deleteTask(index)}>
Delete
</button>

</div>

</li>
        ))}
    </ul>
  )
}
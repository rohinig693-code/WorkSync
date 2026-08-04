export default function Progresstracker({ tasks}) {
  const completedTasks = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
  return (
    <div className="progress-card">

<h2>Your Progress</h2>

<div className="stats">

<div>
<h3>{totalTasks}</h3>
<p>Total Tasks</p>
</div>

<div>
<h3>{completedTasks}</h3>
<p>Completed</p>
</div>

<div>
<h3>{totalTasks-completedTasks}</h3>
<p>Pending</p>
</div>

</div>

<div className="progress-bar">

<div
className="progress"
style={{width:`${progress}%`}}
></div>

</div>

</div>
  )
}
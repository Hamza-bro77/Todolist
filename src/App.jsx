import { useState } from 'react'
import "./App.css"
import Taskinput from './assets/components/Taskinput'
import TaskItem from './assets/components/TaskItem';
import Stats from './assets/components/Stats';

function App() {
  const [toDoList , setToDo] = useState([]);

  const addTask = (taskName) => {
    const newTask = { taskName, checked: false };
    setToDo([...toDoList , newTask]);
  }

  function deleteTask(deleteTaskName){
    setToDo(toDoList.filter(task => task.taskName !== deleteTaskName));
  }

function toggleCheck(taskName) {
  setToDo((prevToDoList) =>
    prevToDoList.map((task) =>
      task.taskName === taskName
        ? { ...task, checked: !task.checked }
        : task
    )
  );
}


  return (
    <>
      <div className='container'>
        <h1>Task Master</h1>

        <Taskinput addTask={addTask} />

        <div className="toDoList">
          <span>To Do </span>
          <ul className="list-items">
            {toDoList.map((task , key) => (
              <TaskItem task={task} key={key} deleteTask={deleteTask} toggleCheck={toggleCheck}/>   
            ))}
          </ul>

          {toDoList.length === 0 && (
            <p className='notify'>You are done</p>
          )}
        </div>
      </div>
      <Stats toDoList={toDoList}/>
    </>
  )
}

export default App

import React, { useState } from 'react'

const Taskinput = ({addTask}) => {
    const [task, setTask] = useState('');
    function handleInput(e){
        setTask(e.target.value)
    }

     function handleAddTask(e){
        e.preventDefault();
        if(task.trim ()==='' )return;
        addTask(task)
        setTask('')
     }   
  return (
    <div>
      <form className='inputField' onSubmit={handleAddTask}>
        <input type="text" value={task}   placeholder='Add Item' onChange={handleInput}/>
         
        <button>+</button>
      </form>
    </div>
  )
}

export default Taskinput

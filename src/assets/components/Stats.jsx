import React from 'react'

const Stats = ({toDoList}) => {
        let countles = toDoList.length;
  return (
    <div className='stats'>
      <p className='notify'>
        {countles ===0 ? 'You got everything! Ready to go ✈' : `You have ${countles} items on your list`}
      </p>
    </div>
  )
}

export default Stats

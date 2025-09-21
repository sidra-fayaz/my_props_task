import React from 'react'

const Button = ({text,color}) => {
    console.log(text,color);
    
  return (
    <div className='gap-2 gap-y-3'>
        <button className={`px-4 py-2 shadow-md ${color}`}>
        {text}
      </button>
    </div>
      
  )
}

export default Button

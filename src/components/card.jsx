import React from 'react'

const Card = ({title,description}) => {
    console.log(title, description);
    
  return (
    <div>
      <h3 className='font-bold'>{title}</h3>
      <p className='text-grey-600 text-sm'>{description}</p>
    </div>
  )
}

export default Card

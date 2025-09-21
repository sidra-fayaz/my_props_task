import React from 'react'

const UserProfile = ({name,age}) => {
    console.log(name,age);
    
  return (
    <div className='flex  gap-2'>
      <h6 className='font-bold gap-1'>{name}</h6>
      <p className='font-sm'> age: {age} </p>
    </div>
  )
}

export default UserProfile

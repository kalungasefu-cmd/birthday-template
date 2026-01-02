import React from 'react'

const Person = (props) => {
  const {name, age, image} = props
  return (
    <div className='container-min'>
        <img src={image} className='image'/>
        <div className='name-age'>
            <h6>{name}</h6>
            <h6>{age} years old</h6>
        </div>
    </div>
  )
}

export default Person
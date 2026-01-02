import React, { useState } from 'react'
import peoples from '../data'
import Person from './Person'

const ListPerson = () => {
  const [persons, setPerson] = useState(peoples);
  const handleClick = () => {
    setPerson([]);
  }

  return (
    <div className='container'>
        <h3>Peoples</h3>
       {persons.map((people) => {
        const {name, image, age} = people;
        return (
            <Person name={name} image={image} age={age} />
        )
       })}
       <button type='button' onClick={handleClick} className='button'> Clear all </button> 
    </div>
  )
}

export default ListPerson
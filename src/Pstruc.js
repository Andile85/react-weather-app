import React from 'react'

 function PStruc(props){

  return(
    <>
      <h3>User Profile </h3>
      <p>User Name: {props.name}</p>
      <p>User Age: {props.age}</p>
      <p>User Location: {props.locations}</p>
    </>
  )
}

export default PStruc
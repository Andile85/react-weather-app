import React from 'react'
import profdata from './profdata.js'
import PStruc from './Pstruc.js'

 function Profile(){

  const profileinfo = profdata.map((profdata)=>{
    <Profile key={profdata.id} name={profdata.name} age={profdata.age}/>

  })
  return (
    <>
      <div>
        {profileinfo}
      </div>

    </>
  )
}
export default Profile
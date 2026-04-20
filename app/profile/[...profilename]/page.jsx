import React from 'react'

async function page({params}) {
const {profilename}=await params
console.log(profilename)
  return (
    <div>
this is prifle name {profilename}
    </div>
  )
}

export default page

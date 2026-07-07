import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'
import RightCard from './RightCard'
function Page1Content(props) {
  return (
  
  <div className="pb-16 pt-6 flex items-center gap-6 h-[95vh] px-18 ">
  <LeftContent />
  <RightContent  users={props.users}/>
 
   </div>
  )
}

export default Page1Content
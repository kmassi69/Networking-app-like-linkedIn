import React from 'react'
import'./Sidebar.css'
import { Avatar } from '@mui/material'
import imgback from './img/imgback.png'
import { useSelector } from 'react-redux'
import { selectUser } from './features/userSlice'

function Sidebar() {

  const user =useSelector(selectUser);

  const recentItem=(topic)=>(
    <div className='recent'>
      <span className='hash'>#</span>
      <p className='topics'>{topic}</p>
    </div>
  )
  return (
    <div className='sidebar'>
      <div className='sidebar__top'>
        <img src={imgback} alt=''/>
        <Avatar src={user.photoUrl} className='sidebar__avatar'/>
        <h2>{user.displayName}</h2>
        <h4>{user.email}</h4>
     </div>
    <div className='sidebar__stats'>
     <div className='sidebar__stat'>
        <p>Who viewed you</p>
        <p className='sidebar__statsno'>10,000</p>
      </div>      
      <div className='sidebar__stat'>
      <p>Views on Posts</p>
      <p className='sidebar__statsno'>50,000</p>
      </div>
    </div>
     <div className='sidebar__bottom'>
      <p>Recents</p>
      {recentItem("reactjs")}
      {recentItem("programming")}
      {recentItem("design")}
      {recentItem("developer")}
      {recentItem("cloud-counselage")}
     </div>
   </div>
  )
}

export default Sidebar
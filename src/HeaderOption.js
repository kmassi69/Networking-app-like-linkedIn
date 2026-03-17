import React from 'react';
import './HeaderOption.css';
import { Avatar } from '@mui/material';
import { useSelector } from 'react-redux';
import { selectUser } from './features/userSlice';

export default function HeaderOption({  onClick,Icon, title, avatar }) {
  const user = useSelector(selectUser);
  return (
    <div onClick={onClick} className='HeaderOption'>
      {Icon && <Icon className='HeaderOption__ICON' />}
      {avatar &&<Avatar src={avatar} className='HeaderOption__ICON'>{user.email[0]}</Avatar>}
      <h3 className='HeaderOption__title'>{title}</h3>
    </div>
  );
}

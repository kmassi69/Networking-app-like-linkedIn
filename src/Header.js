import React from 'react';
import './Header.css';
import SearchIcon from '@mui/icons-material/Search';
import img1 from './img/linkedin.png';
import HomeIcon from '@mui/icons-material/Home';
import GroupIcon from '@mui/icons-material/Group';
import WorkIcon from '@mui/icons-material/Work';
import MessageIcon from '@mui/icons-material/Message';
import NotificationsIcon from '@mui/icons-material/Notifications';
import FeedbackIcon from '@mui/icons-material/Feedback';
import HeaderOption from './HeaderOption';
import { useDispatch } from 'react-redux';
import {logout} from './features/userSlice'
import {auth} from './firebase'

export default function Header() {
  const dispatch = useDispatch();
  const logoutToApp=()=>{
    dispatch(logout());
    auth.signOut();
  }
  return (
    <div className='header'>
      <div className='header__left'>
        <img src={img1} alt='' />
        <div className='header__search'>
          <SearchIcon />
          <input placeholder='Search' type='text' />
        </div>
      </div>
      <div className='header__right'>
        <HeaderOption Icon={HomeIcon} title='Home' />
        <HeaderOption Icon={GroupIcon} title='My Network' />
        <HeaderOption Icon={WorkIcon} title='Jobs' />
        <HeaderOption Icon={MessageIcon} title='Messaging' />
        <HeaderOption Icon={NotificationsIcon} title='Notifications' />
        <HeaderOption Icon={FeedbackIcon} title='Feedbacks' />
        <HeaderOption avatar={true} title='LOGOUT' onClick={logoutToApp} />
      </div>
    </div>
  );
}
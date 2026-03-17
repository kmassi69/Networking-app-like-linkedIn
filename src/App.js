import React, { useEffect } from 'react';
import './App.css';
import Header from './Header';
import Sidebar from './Sidebar';
import FeedSection from './FeedSection';
import Widgets from './Widgets.js';
import { useDispatch, useSelector } from 'react-redux';
import Login from './Login';
import { login, logout, selectUser } from './features/userSlice.js';
import { auth } from './firebase.js';


function App() {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(userAuth => {
      if (userAuth) {
        // User is signed in
        dispatch(login({
          email: userAuth.email,
          uid: userAuth.uid,
          displayName: userAuth.displayName,
          photoUrl: userAuth.photoURL,
        }));
      } else {
        // User is signed out
        dispatch(logout());
      }
    }, error => {
      // Handle any authentication errors here
      console.error('Firebase authentication error:', error);
    });

    return unsubscribe; // Clean up subscription
  }, [dispatch]);

  return (
    <div className="app">
      {!user ? (
        <Login />
      ) : (
        <>
          <Header />
          <div className='app__body'>
            <Sidebar />
            <FeedSection />
            <Widgets/>
          </div>
        </>
      )}
    </div>
  );
}

export default App;

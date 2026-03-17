import React, { useEffect, useState } from 'react';
import './FeedSection.css'; 
import CreateIcon from '@mui/icons-material/Create';
import Option from './Option';
import PhotoIcon from '@mui/icons-material/Photo';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import EventIcon from '@mui/icons-material/Event';
import ArticleIcon from '@mui/icons-material/Article';
import Post from './Post';
import { db } from './firebase';
import firebase from 'firebase/compat/app';
import FlipMove from 'react-flip-move';
import { useSelector } from 'react-redux';
import { selectUser } from './features/userSlice';

function FeedSection() {
  const user=useSelector(selectUser);
  const [input, setInput] = useState('');
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const unsubscribe = db.collection('posts')
      .orderBy("timestamp", "desc")
      .onSnapshot(snapshot => (
        setPosts(snapshot.docs.map(doc => (
          {
            id: doc.id,
            data: doc.data(),
          }
        )))
      ));
      
    return () => unsubscribe();
  }, []);

  const setPost = (e) => {
    e.preventDefault();
    db.collection('posts').add({
      name: user.displayName,
      description: user.email,
      message: input,
      photoUrl: user.photoUrl ||"", 
      timestamp: firebase.firestore.FieldValue.serverTimestamp(),
    });
    setInput(''); // Clear input field after posting
  };

  return (
    <div className='feed'>
      <div className='input-container'>
        <div className='feedInput'>
          <CreateIcon />
          <form>
            <input placeholder='Compose Here!!' value={input} onChange={e => setInput(e.target.value)} type='text' /> 
            <button onClick={setPost} type='submit'>Send</button>
          </form>
        </div>
        <div className='Option'>
          <Option Icon={PhotoIcon} title='Photo' color='#df490a' />
          <Option Icon={VideoLibraryIcon} title='Video' color='#f119e5' />
          <Option Icon={EventIcon} title='Event' color='#c0e53c' />
          <Option Icon={ArticleIcon} title='Article' color='#52ea40' />
        </div>
      </div>
      <FlipMove>
      {posts.map(({ id, data: { name, description, message, photoUrl } }) => (
        <Post
          key={id}
          name={name}
          description={description}
          message={message}
          photoUrl={photoUrl}
        />
      ))}
      </FlipMove>
    </div>
  );
}

export default FeedSection;

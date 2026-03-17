import React, { useState } from 'react';
import './Login.css';
import img from './img/LinkedIn-logo.png';
import { auth } from './firebase';
import { useDispatch } from 'react-redux';
import { login as loginAction } from './features/userSlice'; // Assuming login action is defined here

function Login() {
    const [photoUrl, setPhotoUrl] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();
    const [isRegistering, setIsRegistering] = useState(false); // State to track if user is registering

    const handleSignIn = (e) => {
        e.preventDefault();
        auth.signInWithEmailAndPassword(email, password)
            .then(userAuth => {
                dispatch(loginAction({
                    email: userAuth.user.email,
                    uid: userAuth.user.uid,
                    displayName: userAuth.user.displayName,
                    photoUrl: userAuth.user.photoURL,
                }));
            })
            .catch(error => alert(error));
    };

    const handleRegister = () => {
        if (!name) {
            return alert("Please enter full name");
        }

        setIsRegistering(true); // Set registering state

        auth.createUserWithEmailAndPassword(email, password)
            .then(userAuth => {
                return userAuth.user.updateProfile({
                    displayName: name,
                    photoURL: photoUrl,
                });
            })
            .then(() => {
                dispatch(loginAction({
                    email: email,
                    uid: auth.currentUser.uid,
                    displayName: name,
                    photoUrl: photoUrl,
                }));
            })
            .catch(error => alert(error.message))
            .finally(() => setIsRegistering(false)); // Reset registering state
    };

    return (
        <div className='login'>
            <img src={img} alt='LinkedIn logo' />
            <form>
                {isRegistering ? (
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder='Full Name (required if registering)'
                        type='text'
                    />
                ) : null}
                {isRegistering ? (
                    <input
                        value={photoUrl}
                        onChange={(e) => setPhotoUrl(e.target.value)}
                        placeholder='Profile pic URL (Optional)'
                        type='text'
                    />
                ) : null}
                <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder='E-mail'
                    type='email'
                />
                <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder='Password'
                    type='password'
                />
                {isRegistering ? (
                    <button type='button' onClick={handleRegister}>Register</button>
                ) : (
                    <button type='button' onClick={handleSignIn}>Sign in</button>
                )}
            </form>
            <p>
                {isRegistering ? (
                    <>
                        Already a Member?{' '}
                        <span className='register' onClick={() => setIsRegistering(false)}>Sign In</span>
                    </>
                ) : (
                    <>
                        Not a Member?{' '}
                        <span className='register' onClick={() => setIsRegistering(true)}>Register</span>
                    </>
                )}
            </p>
        </div>
    );
}

export default Login;

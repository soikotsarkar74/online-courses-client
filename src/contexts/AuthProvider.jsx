import React, { useEffect, useState } from 'react';
import { auth } from '../firebase/firebaseinit';
import AuthContext from '../contexts/AuthContext';
import { 
  createUserWithEmailAndPassword, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  signOut
} from 'firebase/auth';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };
  
  const signInUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };
  
  const signInWithGoogle = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  const signOutUser = () => {
    setLoading(true);
    return signOut(auth);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if(currentUser){
        const loggedUser = {email:currentUser.email}
        fetch('https://online-learning-server-pi.vercel.app/getToken',{
          method:"POST",
          headers:{
            'content-type':"application/json"
          },
          body:JSON.stringify(loggedUser)
        })
        .then(res => res.json())
        .then(data =>{
          console.log('After loginData',data.token)
         localStorage.setItem("token", data.token);

        })
      }
      else{
        localStorage.removeItem('token')
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const authInfo = {
    createUser,
    user,
    loading,
    signInUser,
    signInWithGoogle,
    signOutUser
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
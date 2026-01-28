import React from "react";
import '../login/login.css';
import { Link ,useNavigate} from "react-router-dom";
import { useState } from "react";
import { auth} from "../../firebase";
import {  createUserWithEmailAndPassword , updateProfile} from "firebase/auth";
import { doc,setDoc} from "firebase/firestore";
import { db } from "../../firebase";

const Register = () => {
  const fileInputRef = React.useRef(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [isLoading,setLoading]= useState(false)

  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    setLoading(true)
    console.log(email,password);

    createUserWithEmailAndPassword(auth, email, password)
  .then(newUser => {
    console.log(newUser);
    updateProfile(newUser.user, {
      displayName: displayName,
    })
    
    setDoc(doc(db,"users", newUser.user.uid), {
      uid: newUser.user.uid,
      displayName: displayName,
      email: email,
    })
    
    navigate('/dashboard');
        setLoading(false)
    localStorage.setItem('CName',displayName);
    localStorage.setItem('email',newUser.user.email);
    localStorage.setItem('uid',newUser.user.uid)
    
  })
  .catch((err) => {
    setLoading(false)
    console.log(err);
  
  });

  }
    return (
    <div className="login-wrapper">
        < div className="login-container">
        <div className="login-boxes login-left">
        </div>
        <div className="login-boxes login-right">
            <h2 className="login-heading">Create Your Account</h2>
            <form onSubmit={submitHandler}>
                <input  required onChange={(e)=> {setEmail(e.target.value)}} className="login-input"    type="text" placeholder="Email" />
                <input  required onChange={(e)=> {setDisplayName(e.target.value)}} className="login-input"    type="text" placeholder="Admin Name" />
                <input  required onChange={(e)=> {setPassword(e.target.value)}} className="login-input"   type="password" placeholder="Password" />
                {/* <input  style={{display:'none'}} className="login-input"   type="file" ref={fileInputRef} /> */}
                {/* <input className="login-input"   type="button" value='select your logo' onClick={()=>fileInputRef.current.click()}/> */}
                <button className="login-input login-btn"  type="submit" >{isLoading && <i class="fa-solid fa-spinner fa-spin-pulse"></i>} Submit</button>

            </form>
            <Link to='/login' className="register-link">Login With Your Account</Link>
</div>
        </div>  
        </div>
    )
};

export default Register;
import React, { useState } from "react";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";
import GoogleButton from "react-google-button";
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { useUserauth } from "../../context/UserAuthContext";
import "./LandingPage.css"
import auth from "../../firebase.init"


const Login = () => {
     const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const {googlesignin} = useUserauth();
    const {login} = useUserauth();

    console.log("data => ", email);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try{
                                 // console.log(email, password);
            await login(email, password);
                                  // console.log("Login Successful");
            navigate("/");
        }
        catch(err){
            setError(err.message);
            window.alert(error);
        }

    };

   
const handleGoogleSignIn = async (e) => {
    e.preventDefault();
    const provider = new GoogleAuthProvider(); // Initialize Google Auth Provider
  
    try {
      const result = await signInWithPopup(auth, provider); // Google Sign-In
      // Navigate to the dashboard
      navigate("/");
    } catch (error) {
      console.log("Google Sign-In Error:", error.message);
    }
  };
  

  return (
    <div className="landing-page">
      <div className="left-panel">
        <LinkedInIcon className="linkedin-logo" />
        <h1 className="main-heading">Welcome to LinkedIn</h1>
        <p className="sub-heading">Connect. Grow. Succeed.</p>
            <img
            src="https://www.svgrepo.com/show/493207/people-who-work-while-maintaining-social-distance.svg"
            alt="Working illustration"
            className="illustration"
            />
      </div>

      <div className="right-panel">
        <div className="form-card">
          <h2>Sign in to your account</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="primary-btn">Log In</button>
          </form>
          <div className="divider">or</div>
          <GoogleButton className="g-btn" onClick={handleGoogleSignIn} />
          <p className="redirect-text">
            Don't have an account?
            <Link to="/signup"> Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
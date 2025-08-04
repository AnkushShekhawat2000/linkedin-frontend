

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import GoogleButton from "react-google-button";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { useUserauth } from "../../context/UserAuthContext";
import "./LandingPage.css";

const SignUp = () => {

    const [username, setUsername] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [password, setPassword] = useState("");
    const {signin}  = useUserauth();
    const {googlesignin} =useUserauth();

   const navigate = useNavigate();
 
    const handleSubmit = async (e) => {
       
      e.preventDefault();
      setError("");

    try{
           await signin(email, password);

            const user = {
            username: username,
            name: name,
            email: email,
            password:password,
            }


          const response = await fetch("https://linkedln-backend-ep3u.onrender.com/register" , {
            method : "POST",
            headers : {
                'content-type' : "application/json"
            },
            body : JSON.stringify(user),
           })

           if(!response.ok){
            const errorData = await response.json();
            throw new Error(errorData.message || "something went wrong");
           }

           const data = await response.json();
          
           navigate("/");

        } catch(err){
          setError(err.message);
          window.alert(err.message);
        }
    
    };



    const  handleGoogleSignIn = async(e) =>{
      e.preventDefault();
      try{
        await googlesignin();
        navigate("/");
      } catch(error){
        console.log(error.message);
      }
    }

  return (
    <div className="landing-page">
      <div className="left-panel">
        <LinkedInIcon className="linkedin-logo" />
        <h1 className="main-heading">Join LinkedIn</h1>
        <p className="sub-heading">Your journey starts here.</p>
         <img
            src="https://www.svgrepo.com/show/493207/people-who-work-while-maintaining-social-distance.svg"
            alt="Working illustration"
            className="illustration"
            />
      </div>

      <div className="right-panel">
        <div className="form-card">
          <h2>Create your account</h2>
            <form onSubmit={handleSubmit}>

                      <input className="display-name" style={{ backgroudColor: "red" }}
                          type="username"
                          placeholder="@username "
                          onChange={(e) => setUsername(e.target.value)}
                      />

                      <input className="display-name" style={{ backgroudColor: "red" }}
                          type="name"
                          placeholder="Enter Full Name"
                          onChange={(e) => setName(e.target.value)}
                      />

                      <input className="email"
                          type="email"
                          placeholder="Email address"
                          onChange={(e) => setEmail(e.target.value)}
                      />



                      <input className="password"
                          type="password"
                          placeholder="Password"
                          onChange={(e) => setPassword(e.target.value)}
                      />


                      <div className="btn-login">
                          <button type="submit" className="primary-btn">Sign Up</button>
                      </div>
            </form>
          <div className="divider">or</div>
          <GoogleButton className="g-btn" onClick={handleGoogleSignIn} />
          <p className="redirect-text">
            Already have an account?
            <Link to="/login"> Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

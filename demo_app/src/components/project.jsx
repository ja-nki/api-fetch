import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { useNavigate } from 'react-router-dom';

function Registration() {
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [step, setStep] = useState('send'); 
  const[ user,setUser]=useState({
    userEmail:"",userPass:""
  });
const navigate=useNavigate();
  const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

  async function sendOtp (event)  {
    event.preventDefault();
    const otp = generateOtp();
    setGeneratedOtp(otp);

    const templateParams = {
      email: user.userEmail,
      otp: otp,
    };

    try {
      await emailjs.send('service_qoup8it', 'template_w2g7zrq', templateParams, 'WL3jJuNfKCkRfuzoq');
      alert('OTP sent to your email!');
      setStep('verify');
    } catch (error) {
      console.error( error);
      alert('Invalid Email!!!');
      const e=document.getElementById("email");
const p=document.getElementById("pass");
e.value="";
p.value="";
    }
console.log(user);


    
  }
function handleChange(e){
  // console.log(e.target.value);
  setUser({...user,[e.target.name]:e.target.value});
  
}

  function verifyOtp () {
    if (enteredOtp === generatedOtp) {
      alert('Registered Successfully!');
      
      navigate('/login',{state:{user:user}})
    } else {
      alert('Invalid OTP. Please try again.');
    }

  }

  return (
    <div style={{ padding: '20px' ,backgroundImage:"url('https://wallpapers.com/images/hd/movie-poster-background-jd1c45cjm7vba7gg.jpg'",backgroundSize:"cover",minHeight:"100vh"}}>
      <h2 className="text-center text-light">Register</h2>
      <form className="d-flex flex-column align-items-center" autoComplete="on"onSubmit={ sendOtp }>
        <input
          className="form-control w-25 mb-3"
          type="email"
          placeholder="Enter your email"
          name='userEmail'
          id='email'
          
          onChange={handleChange}
          required
        />
        <input
          className="form-control w-25 mb-3"
          type="password"
          placeholder="Enter new password"
          name='userPass'
          id='pass'
          onChange={handleChange}
          required
        />

        {step === 'send' ? (
          <button type="submit" className="btn btn-primary btn-sm">
            Send OTP
          </button>
        ) : (
          <>
            <input
              className="form-control w-25 mb-3"
              type="text"
              placeholder="Enter the OTP"
              value={enteredOtp}
              onChange={(e) => setEnteredOtp(e.target.value)}
              required
            />
            <button type="button" onClick={verifyOtp} className="btn btn-success btn-sm">
              Verify OTP
            </button>
          </>
        )}
      </form>
    </div>
  );
}

export default Registration;
import {useState} from "react";
import"./App.css";

function App() {
  const [email, setEmail]=useState("");
  const [password, setPassword]=useState("");
  const [showPassword, setShowPassword]=useState("");
  const [message, setMessage]=useState("");

   function containsCap(password) {
   
    if(!/[A-Z]/.test(password)){
      setMessage("Password must contain one Capital Letter");
      return false;
    }
    return true;
  }

  function containsNum(password) {
     if(!/[0-9]/.test(password)){
      setMessage("Password must contain one Number");
      return false;
    }
    return true;
  }
  
  function containsSpecial(password) {
    if(!/[!@#$%^&*,.?:{}<>|"']/.test(password)){
      setMessage("Password must contain one special character");
      return false;
    }
    return true;
  }

  function nonContinuousNum(password) {
    let arr = password.match(/[0-9]/g);

    for(let i=0; i<arr.length-2; i++){
      let a = Number(arr[i]);
      let b = Number(arr[i+1]);
      let c = Number(arr[i+2]);

      if(
        (b-a === 1 && c-b === 1) || (a-b === 1 && b-c === 1)
      )
      {
        setMessage("Password must not contain continuous numbers");
        return false;
      }
    }
    return true;
  }

  function nonContinuousAlpha(password) {
    let value = password.toLowerCase();
    let arr = value.match(/[a-z]/g);

    for(let i=0; i<arr.length-2; i++){
      let a = arr[i].charCodeAt(0);
      let b = arr[i+1].charCodeAt(0);
      let c = arr[i+2].charCodeAt(0);

      if (
          (b === a + 1 && c === b + 1) ||
          (b === a - 1 && c === b - 1)
        )
        {
          setMessage("Passwor must not continuous alphabets");
          return false;  
        }
    }
    return true;
  }

  function checkLength(password) {
     if(password.length < 8){
      setMessage("Password must contain at least 8 character");
      return false;
    }
    return true;
  }


  function Login(e){
    e.preventDefault();

    if(containsCap(password) && containsNum(password) && containsSpecial(password) && nonContinuousNum(password) && nonContinuousAlpha(password) && checkLength(password)){
      setMessage("Login Successful!");
    }
    else{
      setMessage("Login UnSuccessful!");
    }    
  }
  return(
    <div className="container">
      <div className="login-box">
        <h2>Login Page</h2>
        <form onSubmit={Login}>
          <label>Email</label>
          <input type="email" placeholder="Enter your Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
          <label>password</label>
          <input type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}/>
           <div className="show-password">
            <input type="checkbox" checked={showPassword} onChange={() => setShowPassword(!showPassword)}/>
            <span>Show Password</span>
          </div>
          <button type="submit">Login</button>
          <p>{message}</p>
        </form>
      </div>
    </div>
  );
  
}
export default App;

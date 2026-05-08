const { useState, useEffect, useRef} = React;

export const OTPGenerator = () => {
 const [timeLeft, settimeLeft] = useState(0)
 const  [otp, setotp] = useState("Click 'Generate OTP' to get a code")          
 const [isButtonDisabled, setisButtonDisabled] = useState(false)
 const [expiry, setexpiry] = useState("")
 const isFirstRender = useRef(true)

   useEffect(() => {
    if(isFirstRender.current){
      isFirstRender.current = false
      return
    }
     if(timeLeft <= 0){
    setotp("Click 'Generate OTP' to get a code")
    setisButtonDisabled(false)
    setexpiry("OTP expired. Click the button to generate a new OTP")
    return
    }

    else{
     setexpiry(`Expires in: ${timeLeft} seconds`)
   const countDown = setTimeout(() => {
        settimeLeft(t => t - 1)
        },1000
      )
      return () => clearTimeout(countDown)
    }
  },[otp,timeLeft]
  )
function generateOtp(){
  settimeLeft(5)
  const newOtp = Math.floor(1000 + Math.random() * 600000)
  setotp(newOtp)
  setisButtonDisabled(true)
  setexpiry(`Expires in: ${timeLeft} seconds`)

 
}


 return (
  <div className="container">
 <h1 id="otp-title">OTP Generator</h1>
 <h2 id="otp-display">{otp}</h2>
 <p id="otp-timer" aria-live="polite">{expiry}</p>
 <button id="generate-otp-button" onClick={generateOtp} disabled={isButtonDisabled}>Generate OTP</button>
  
  </div>
 )





}; 
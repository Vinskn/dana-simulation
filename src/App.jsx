import { useRef, useState } from 'react'
import './App.css'
import { useNavigate } from 'react-router-dom';
import Popup from './Popup';
import SVG from './svgAssets';


function App() {

    const navigate = useNavigate();

    const [ counter, SetCounter ] = useState(1);
    const [showPopup, setShowPopup] = useState(false);
    const [ errorType, setErrorType ] = useState()
    const email = useRef(null);
    const pass = useRef(null);

    const error1 = {
        title: "Password Salah",
        body: "Silahkan isi ulang password yang benar."
    }
    const error2 = {
        title: "Isi Semua Kolom",
        body: "Silahkan isi Semua kolom dengan benar!"
    }

    const send = (e) =>{
        e.preventDefault();

        if (email.current.value == "" | pass.current.value == "") {
            setShowPopup(true);
            setErrorType(error2)
            return
        }

        if (counter === 1) {
            pass.current.value = ""
            setShowPopup(true);
            setErrorType(error1)
            SetCounter(2);
        } 
        if (counter == 2) {
            navigate('/warning', {
                state: {
                    email: email.current.value,
                    password: pass.current.value
                }
            })
        }
    }

  return (
    <div className='flex justify-center items-center w-screen h-screen relative'>
        <Popup visible={showPopup} onClose={() => setShowPopup(false)} message={errorType} />
      <div className='rounded-xl shadow-xl bg-white text-black flex justify-between gap-5 w-[70%] h-[70%]'>
        <div className='relative w-1/2 bg-left rounded-l-xl'>
            <div className='clip-ellipse w-full bg-bubble h-[115%] absolute rounded-l-xl' />
            <div className='relative text-center pt-[10%]'>
                <h2 className='font-sans font-extrabold text-white text-4xl mt-5'>DANA</h2>
                <p className='mt-8 text-desc font-sans text-lg'>
                    Welcome to the app! OB <br />
                    Please type your email or username <br />
                    and your password to login.
                </p>
            </div>
        </div>

        <div className='w-1/2 pt-14 px-5'>
            <h2 className='font-sans text-4xl text-loginJdl font-semibold '>Login</h2>
            <form onSubmit={send}>
                <div className='flex flex-col text-loginTxt'>
                    <label className='mt-3 text-sm font-semibold' htmlFor="email">Email or username</label>
                    <input ref={email} className='border border-gray-300 py-1 px-2 rounded-lg mt-2 shadow-md focus:outline-0 focus:ring-1 focus:ring-blue-200' type="email" name="email" id="email" />
                </div>
                <div className='flex flex-col text-loginTxt'>
                    <label className='mt-3 text-sm font-semibold' htmlFor="pass">Password</label>
                    <input ref={pass} className='border border-gray-300 py-1 px-2 rounded-lg mt-2 shadow-md focus:outline-0 focus:ring-1 focus:ring-blue-200' type="password" name="pass" id="pass" />
                </div>
                <button type='submit' className='mt-7 bg-btn px-8 py-1.5 rounded-lg text-white font-semibold'>Login</button>
            </form>
            <div className='mt-5 border-t-1 border-left/30'>
                <p className='underline text-sm text-bubble mt-3 cursor-pointer'>Forgot Your Password?</p>
            </div>
        </div>
      </div>
    </div>
  )
}

export default App

import { useState, useCallback ,useEffect ,useRef} from 'react'
import './App.css'


function App() {
  const [length, setlength] = useState(8)
  const [numberallowed, setnumberallowed] = useState(false)
  const [charallowed, setcharallowed] = useState(false)
  const [password, setpassword] = useState("")
  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberallowed) str += "0123456789"
    if (charallowed) str += "@#$%*&! "

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)

      pass += str.charAt(char)

    }
    setpassword(pass

    )

  }, [length, numberallowed, charallowed, setpassword])
    useEffect(()=>{
    passwordGenerator() 
  },[length,numberallowed,charallowed,passwordGenerator])
 
  const copytoboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 8)
    window.navigator.clipboard.writeText(password)  
    alert("copied to clipboard")
  }, [password])




  return (
    <>
      <div className='w-full h-40 max-w-md shadow-md mx-auto my-50 rounded-lg px-4 text-gray-400 bg-gray-300'>
        <h1 className='text-2xl font-bold  text-center mb-4'>Password Generator</h1>
        <div className=''>
          <input
            type="text"
            value={password}
            className='outline-none w-80 bg-gray-700 text-white text-center py-2 mb-4 rounded-lg border-2 border-gray-600'
            readOnly
            placeholder='password'
            ref={passwordRef}
          />
          <button
           className='w-20 h-11 mx-2 rounded-md bg-orange-300 text-white font-bold hover:bg-orange-200 transition-colors hover:text-orange-400 duration-300'
            onClick={copytoboard}>
            copy
          </button>

        </div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input
              type="range"
              min="8"
              max="100"
              value={length}
              className='curser-pointer'
              onChange={(e)=>{setlength(e.target.value)}}
            />
            <label className='text-gray-500 font-bold mx-2'> length : {length}</label>

          </div>
          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={numberallowed}
              id="numberInput"
              onChange={() => {
                setnumberallowed((prev) => !prev);
              }}
            />
            <label className='text-gray-500 font-bold' htmlFor="numberInput">Number</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={charallowed}
              id="numberInput"
              onChange={() => {
                setnumberallowed((prev) => !prev);
              }}
            />
            <label className='text-gray-500 font-bold' htmlFor="numberInput">Characters</label>
          </div>
        </div>

      </div>

    </>
  )
}

export default App

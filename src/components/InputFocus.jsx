// InputFocus.jsx
import {useRef} from "react"

export default function InputFocus() {

  const inputRef = useRef(null)


  const handleClick=()=>{
    inputRef.current.focus()
  }

  // ✅ create ref → const inputRef = useRef(null)

  // ✅ handleClick function
  //    → inputRef.current.focus()  ← focuses the input

  return (
    <div>
      <h2>1. Input Focus</h2>

      <input ref={inputRef} placeholder="Enter"></input>

      <button onClick={handleClick}>Submit</button>

      {/* ✅ input → attach ref={inputRef} */}
      {/* ✅ button → onClick calls handleClick */}
      {/*    button text → "Focus Input" */}

    </div>
  )
}

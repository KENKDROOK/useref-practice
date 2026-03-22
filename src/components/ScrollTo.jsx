// ScrollTo.jsx
import { useRef } from "react"

export default function ScrollTo() {

  // ✅ create 3 refs
  const topRef = useRef(null)
  const middleRef = useRef(null)
  const bottomRef = useRef(null)

  const scrollToTop = () => {
    topRef.current.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToMiddle = () => {
    middleRef.current.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToBottom = () => {
    bottomRef.current.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div>
      <h2>3. Scroll To Section</h2>

      <button onClick={scrollToTop}>Top</button>
      <button onClick={scrollToMiddle}>Midlle</button>
      <button onClick={scrollToBottom}>Bottom</button>

      {/* ✅ 3 buttons */}
      {/* button 1 → "Scroll to Top"    → calls scrollToTop */}
      {/* button 2 → "Scroll to Middle" → calls scrollToMiddle */}
      {/* button 3 → "Scroll to Bottom" → calls scrollToBottom */}

      {/* ✅ Top section */}


      <div ref={topRef} style={{ marginTop: "20px", padding: "40px",height: "100vh"  , background: "#f0f0f0" }}>
        <h3>Top Section</h3>
      </div>

      {/* ✅ Middle section */}
      <div ref={middleRef} style={{ marginTop: "400px", height: "100vh"  ,padding: "40px", background: "#d0f0d0" }}>
        <h3>Middle Section</h3>
      </div>

      {/* ✅ Bottom section */}
      <div ref={bottomRef} style={{ marginTop: "400px", height: "100vh"  ,padding: "40px", background: "#d0d0f0" }}>
        <h3>Bottom Section</h3>
      </div>

    </div>
  )
}

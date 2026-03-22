// VideoPlayer.jsx
import { useRef } from "react"

// Free sample video URL you can use:
// https://www.w3schools.com/html/mov_bbb.mp4

export default function VideoPlayer() {

  const videoRef = useRef(null)

  const handlePlay = () => {
    videoRef.current.play()
  }

  const handlePause = () => {
    videoRef.current.pause()
  }

  return (
    <div>
      <h2>2. Video Player</h2>

      <video ref={videoRef} src="https://www.w3schools.com/html/mov_bbb.mp4" width="400"></video>
      <button onClick={handlePlay}>Play</button>
      <button onClick={handlePause}>Pause</button>
      {/* ✅ video tag → attach ref={videoRef} */}
      {/*    src="https://www.w3schools.com/html/mov_bbb.mp4" */}
      {/*    width="400" */}

      {/* ✅ Play button  → onClick calls handlePlay */}
      {/* ✅ Pause button → onClick calls handlePause */}

    </div>
  )
}

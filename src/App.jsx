// App.jsx
import InputFocus from "./components/InputFocus"
import ScrollTo from "./components/ScrollTo"
import VideoPlayer from "./components/VideoPlayer"

export default function App() {
  return (
    <div>
      <h1>useRef Practice 🎯</h1>
      <InputFocus></InputFocus>
      <VideoPlayer></VideoPlayer>
      <ScrollTo></ScrollTo>
      {/* ✅ Component 1 — InputFocus */}
      {/* ✅ Component 2 — VideoPlayer */}
      {/* ✅ Component 3 — ScrollTo */}

    </div>
  )
}

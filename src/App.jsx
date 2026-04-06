import CloudCover from "./components/CloudCover"
import ColdTemperature from "./components/ColdTemperature"
import HotTemperature from "./components/HotTemperature"
import Rain from "./components/Rain"

function App() {
  
  let content
  const cloudCover = true

  const isRain = true

  const temperature = 61

  if (cloudCover) {
    content = <CloudCover />
  }

  return (
    <>
      <div className="App container mt-5">
        <div className="row">
          {/* YOUR CODE HERE */}
          {content}
          {isRain && <Rain />}
          {temperature > 60 ? <HotTemperature /> : <ColdTemperature />}
        </div>
      </div>
    </>
  )
}

export default App
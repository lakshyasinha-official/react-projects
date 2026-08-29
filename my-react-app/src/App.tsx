
import './App.css'
// The accordion component is currently implemented in JSX without type declarations.
// @ts-expect-error No declaration file exists for this JavaScript module.
import Accordian from './component/accordian'
function App() {


  return (
    <div className = "app">
      <Accordian/> 
    </div>
  )
}

export default App

import Main from "./Components/Main"
import Navbar from "./Components/Navbar"
import Top_navbar from "./Components/Top_navbar"

const App = () => {
  return (
    <div className="flex">
       <Navbar />
    <div className="flex flex-col flex-1">
      <Top_navbar />
      <Main/>
     
      
    </div>
    </div>
  )
}

export default App

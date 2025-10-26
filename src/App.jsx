import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import { Home,Auth,Orders } from "./pages"

function App() {

  return (
    <>
       <Router>
        <Routes>
          <Route path="/home" element={<Home/>}/>
          <Route path="/auth" element={<Auth/>}/>
          <Route path="/orders" element={<Orders/>}/>
        </Routes>
       </Router>
    </>
  )
}

export default App

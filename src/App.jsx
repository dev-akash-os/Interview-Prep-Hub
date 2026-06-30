import { Route,Routes } from "react-router-dom"
import Dashboard from "./pages/Dashboard";
import Questions from "./pages/Questions";
import Bookmarks from "./pages/Bookmarks";
import Analytics from "./pages/Analytics";
import Navbar from './components/Navbar'
function App() {

  return (
    <>
    <Navbar/>
   <Routes>
      <Route path='/' element={<Dashboard/>}/>
      <Route path='/questions' element={<Questions/>}/>
      <Route path='/bookmarks' element={<Bookmarks/>}/>
      <Route path='/analytics' element={<Analytics/>}/>
   </Routes>
</>
  )
}

export default App

import Home from "./pages/Home.jsx";
import Category from "./pages/Category.jsx";
import New from  "./pages/New.jsx";
import { Routes,Route } from "react-router-dom";

function App(){
  
  return(<>

  <Routes>
    <Route path="/" element={<Home/>}></Route>
    <Route path="/category" element={<Category/>}></Route>
    <Route path="/new" element={<New/>}></Route>
  </Routes>
  
  </>)
}

export default App;
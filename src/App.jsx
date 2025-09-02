import ExpenseContainer from "./Component/ExpenseContainer"
import { BrowserRouter , Routes,Route } from "react-router-dom"
import Open from "./Component/Open"
function App() {
  return(
    <div>
       <BrowserRouter>
       <Routes>
        <Route  path="/button"   element={<ExpenseContainer/>}/>
        <Route path="/" element={<Open/>}/>
       </Routes>
       
       </BrowserRouter>
    </div>
   
  )

}

export default App

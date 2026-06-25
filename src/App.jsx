import { Route, Routes } from "react-router-dom"
import Navbar from "./Components/Navbar"
import routes from "./Components/routes"

const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      {routes.map(({path,element})=>(
        <Route key={path} path={path} element={element}>

        </Route>
      ))}
    </Routes>
    </>
  )
}

export default App
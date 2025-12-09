import React from "react"
import RoutesRoutes from "./routes/Routes.routes"
import { Provider } from "react-redux"
import store from "./Redux/store"
import { getTopUsers, readData } from "./functions/firebase"

function App(){
  return (
    
    <Provider store={store}>
      <RoutesRoutes/>
    </Provider>
  )
}

export default App
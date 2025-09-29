
import {Navigate, Route , Routes, useNavigate} from "react-router-dom"
import AuthPage from "./component/Login"

import { useEffect, useState  } from "react"
import CreateUrl from "./component/CreateUrl";
import ProtectedRoute from "./component/ProtectedRoute";



function App() {
    const [token , setToken] = useState<string>("");
    


    const navigate = useNavigate();

    useEffect(()=>{
      //  localStorage.setItem("token", token);
     if( token ){

       navigate("/yourUrls")
      }
    }, [token , navigate])

    const tokenUpdate = (newToken : string) =>{
         setToken(newToken) ;
    }
  

  return (
    <>
 

    <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<AuthPage updateToken={tokenUpdate} />} />
    
     
        <Route path="/yourUrls"
         element={
              <ProtectedRoute 
                  children=
                {<CreateUrl/>}
              />}
     />

    </Routes>
    
    </>
  )
}

export default App

import { use, useEffect } from "react";
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AuthProvider, { useAuth } from "./context/AuthProvider"
import Auth from "./pages/Auth"
import Home from "./pages/Home";

function Container(){
  const { currentUser, users } = useAuth();
  const navigate = useNavigate();
  useEffect(()=>{
    if(currentUser === null){
      navigate('/auth');
    } else {
      navigate('/dashboard');
    }
  }, [currentUser])
  return(<>
  <Toaster position='top-right'/>
    <Routes>
    <Route path="/auth" element={<Auth/>}/>
    <Route path='/dashboard' element={<Home/>}/>
    </Routes>
    </>
  )
}

function App() {
  return(
    <BrowserRouter>
    <AuthProvider>
      <Container/>
    </AuthProvider>
    </BrowserRouter>
  )
}

export default App

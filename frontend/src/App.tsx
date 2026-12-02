import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainPage from "./pages/MainPage";
import ShowScannedPart from "./components/ShowScannedPart";
import ProductImageUpload from "./components/ProductImageUpload";
import Login from "./components/Login";
import Register from "./components/Register";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import AdminPanel from "./components/AdminPanel";
import HasAccess from "./components/HasAccess";
import AdminAssembliesDashboard from "./components/AdminAssembliesDashboard";
import AdminUsersDashbaord from "./components/AdminUsersDashboard";


export default function App(){
  return(
    <BrowserRouter>
    <Navbar/>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={ <Login/> }/>
        <Route path="/register" element={ <Register/> }/>

        <Route element={<HasAccess allowedRoles={["operator", "supervisor", "admin"]} fallback={<Navigate to={"/login"} replace/>}/>}>
        <Route path="/" element={ <MainPage/> }/>
        <Route path="/dashboard" element={ <ShowScannedPart/> }/>
        <Route path="/profile" element={ <Profile/> }/>
        </Route>

        {/* Supervisor & Admin Routes */}
        <Route element={<HasAccess allowedRoles={["supervisor", "admin"]} fallback={<Navigate to={"/"} replace/>} />}>
        </Route>

        {/* Admin-only Routes */}
        <Route element={<HasAccess allowedRoles={["admin"]} fallback={<Navigate to={"/"} replace/>} />}>
          <Route path="/upload" element={ <ProductImageUpload/> }/>
          <Route path="/adminpanel" element={ <AdminPanel/> }/>
          <Route path="admin-assembly-dashboard" element={ <AdminAssembliesDashboard/> }/>
          <Route path="admin-users-dashboard" element={ <AdminUsersDashbaord/> } />
        </Route>
        
      </Routes>
    </BrowserRouter>
  )
}

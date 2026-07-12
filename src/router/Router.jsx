import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "../Layouts/Layout";

import Dashboard from "../pages/Dashboard/Dashboard";
import Schedule from "../pages/Schedule/Schedule";
import Profile from "../pages/Profile/Profile";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";

import Salary from "../pages/Salary/Salary";
import Statistics from "../pages/Statistics/Statistics";
import Exports from "../pages/Exports/Exports";


function Router(){

return (

<BrowserRouter>

<Routes>

    <Route path="/salary" element={<Salary/>}/>

<Route path="/statistics" element={<Statistics/>}/>

<Route path="/exports" element={<Exports/>}/>


<Route path="/login" element={<Login/>}/>

<Route path="/register" element={<Register/>}/>


<Route element={<Layout/>}>


<Route path="/" element={<Dashboard/>}/>

<Route path="/schedule" element={<Schedule/>}/>

<Route path="/profile" element={<Profile/>}/>

<Route element={<Layout/>}>

<Route path="/" element={<Dashboard/>}/>

<Route path="/schedule" element={<Schedule/>}/>

<Route path="/profile" element={<Profile/>}/>

<Route path="/salary" element={<Salary/>}/>

<Route path="/statistics" element={<Statistics/>}/>

<Route path="/exports" element={<Exports/>}/>

</Route>

</Route>


</Routes>

</BrowserRouter>

)

}


export default Router;
import React from 'react'
import {Routes, Route,Navigate  } from 'react-router-dom';
import Login from '../screens/Login';
import Signup from '../screens/Signup';
import Landing from '../screens/Landing';
import Dashboard from '../screens/Dashboard';
import { useAuth } from '../modules/context/AuthContext';
export default function MainRoutes() {
    const auth =useAuth();
    return (
        <Routes>
            <Route path="/" element={<Landing  />} />
            <Route path="/signIn" element={<Login />} />
            <Route path="/signUp" element={<Signup />} />
           ( auth?.isLoggedIn && auth.user &&
            <Route path="/dashboard" element={<Dashboard />} />)
        </Routes>
    )
}

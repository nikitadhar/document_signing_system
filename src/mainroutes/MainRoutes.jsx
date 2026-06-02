import React from 'react'
import {Routes, Route,Navigate  } from 'react-router-dom';
import Login from '../screens/Login';
import Signup from '../screens/Signup';
import Landing from '../screens/Landing';
import Dashboard from '../screens/Dashboard';
export default function MainRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Landing  />} />
            <Route path="/signIn" element={<Login />} />
            <Route path="/signUp" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
    )
}

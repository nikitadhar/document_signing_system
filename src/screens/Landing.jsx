import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { useNavigate } from 'react-router-dom';
export default function Landing() {
    const navigate = useNavigate()
    return (
        <div className='flex flex-col flex-1'>
            <AppBar position="static" color="primary" elevation={0}>
                <Toolbar sx={{ justifyContent: "flex-end" }}>

                    <Button color="inherit" onClick={() => navigate("signup")}>Signup</Button>
                    <Button color="inherit" onClick={() => navigate("signIn")}>Login</Button>

                </Toolbar>
            </AppBar>
            <div className="flex flex-col md:flex-row flex-1">
                <div className='flex-1 h-full'>
                    <div className='flex flex-col justify-center items-center h-full'>
                        <Typography variant='h1'>
                            E-Signature
                        </Typography>
                        <Typography variant='body1'>
                            Introducing eSign Online Digital Signature Service
                        </Typography>
                        <Button variant="outlined"
                        onClick={()=>navigate('signIn')} 
                        sx={{
                            bgcolor: "primary.main",
                            color: 'white',
                            marginTop: 3,
                            "&:hover": {
                                bgcolor: "primary.dark",
                            },
                            width: "250px",
                            height: "50px",
                        }}>Get Started</Button>
                    </div>
                </div>
                <div className='flex-1'>

                    <img src='images/eSign.png' alt='e-sign' className='h-full' />
                </div>
            </div>
        </div>
    )
}

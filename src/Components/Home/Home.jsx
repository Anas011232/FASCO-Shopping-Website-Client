import React from 'react';
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';
import Header from '../Header/Header';
import Arrivals from '../Arrivals/Arrivals';

const Home = () => {
    return (
        <div className='max-h-screen ml-5 mr-5 lg:ml-30  lg:mr-30'>
           <Navbar></Navbar>
           <Header></Header>
           <Arrivals></Arrivals>
           <Outlet></Outlet>
            
        </div>
    );
};

export default Home;
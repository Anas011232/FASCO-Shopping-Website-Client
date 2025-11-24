import React from 'react';
import { Link } from 'react-router';

const Navbar = () => {

    const links=<>
            <Link to="/">Home</Link>
            <Link to="/deals">Deals</Link>
            <Link to="/arrivals">New Arrivals</Link>
            <Link to="/packages">Packages</Link>
            <Link to="/add">Add Products</Link>

            
            <Link to="/signIn">Sign in</Link>
            
             <button className="btn btn-neutral"><Link to="/signUp">Sign Up</Link></button>
            
    
    </>
    return (
        <div className="navbar bg-base-100 ">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 ">
                        {links}
                    </ul>
                </div>
                 <img src="FASCO.png" className='mt-9' width={80} alt="" /> 
            </div>
            <div className="navbar-center hidden lg:flex mt-10">
                <ul className="menu menu-horizontal px-1">
                    <div className='flex gap-15 justify-between items-center'>
                         {links}
                    </div>
                </ul>
            </div>
            
        </div>
    );
};

export default Navbar;
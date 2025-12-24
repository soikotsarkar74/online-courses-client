import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../Page/Footer/Footer';
const RootLayout = () => {
	return (
		<div className='max-w-7xl mx-auto'>
			<Navbar></Navbar>
			<Outlet></Outlet>
			<Footer/>
		
		</div>
	);
};

export default RootLayout;
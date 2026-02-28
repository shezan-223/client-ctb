import React from 'react';
import Dashboard from './src/Dashboard';
import { Outlet } from 'react-router';

const RootLayout = () => {
    return (
        <div>
           
            <Outlet></Outlet>
        </div>
    );
};

export default RootLayout;
import React from 'react';
import Dashboard from '../Dashboard';
import Banner from './Banner';
import MainSection from '../MainSection';

const Home = () => {
    return (
        <div className=' lg:container mx-auto'>

            <Dashboard></Dashboard>
            <Banner></Banner>
            <MainSection></MainSection>
        </div>
    );
};

export default Home;
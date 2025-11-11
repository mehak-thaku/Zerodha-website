import React from 'react';
import Hero from "./Hero"
import Awards from "./Awards"
import Status from "./Status"
import Pricing from "./Pricing"
import Education from "./Education"
import OpenAccount from '../OpenAccount';
import Navbar from '../Navbar';
import Footer from '../Footer';
function HomePage() {
    return ( 
        <div>
            <>
            <Hero></Hero>
            <Awards></Awards>
            <Status></Status>
            <Pricing></Pricing>
            <Education></Education>
            <OpenAccount></OpenAccount>
            </>
        </div>
     );
}

export default HomePage;
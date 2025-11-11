import React from 'react'
import { Link } from 'react-router-dom'

function Hero() {
    return (
        <div className="container p-4">
            <div className="row text-center">
                <img src='Media/images/homeHero.PNG' alt="Hero" className='img-fluid'/>
                <h2 className='mt-5'>Invest in everything</h2>
                <p className='p-1'>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more. </p>
               <Link to="http://localhost:3000/signup"><button className='btn btn-primary p-2 fs-5 mb-4' style={{width:'180px', margin:"0 auto"}} >Sign-up for Free</button></Link>
            </div>
        </div>
    );
}

export default Hero;
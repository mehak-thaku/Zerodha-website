import React from 'react'
import { Link } from 'react-router-dom'

function OpenAccount() {
    return ( 
    <div className="container p-5 mt-3">
            <div className="row text-center">
                <h2 className='mt-5'>Open a Zerodha account</h2>
                <p className='p-1 text-muted mt-3'>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades. </p>
                <Link to="http://localhost:3000/signup"><button className='btn btn-primary p-2 fs-5 mt-2' style={{width:'180px', margin:"0 auto"}}>Sign-up for Free</button></Link>
            </div>
        </div>
    );
}

export default OpenAccount;
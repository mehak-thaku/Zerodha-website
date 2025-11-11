import React from "react";
export default function RightImages({listName,listDescription,link,image}){
    return(
        <div className="container">
            <div className="row mb-5 mt-5 ">
                <div className="col-5 text-start mt-5 p-5">
                   <h1>{listName}</h1>
                   <p>{listDescription}</p>
                   <p><a href="#">{link}</a></p>
                </div>
                <div className="col-7">
                    <img src={image} alt="img"style={{width:"490px", marginLeft:"60px"}}/>
                </div>
                </div>
            </div>
            
    )
}
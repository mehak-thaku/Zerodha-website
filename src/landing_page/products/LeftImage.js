import React from "react";
function LeftImage({urlimg,productName,productDescription,tryDemo,LearnMore,Googleplay,Appstore}){
    return(
<div className="container mb-5">
    <div className="row mb-5 mt-5">
        <div className="col-6 p-2 ">
        <img src={urlimg} alt={productName}  style={{width: "500px"}}/>
        </div>
        <div className="col-6 p-5">
        <h2 className="m-3">{productName}</h2>
        <p className="text-muted m-3 fs-5">{productDescription}</p>
        <div className="Linked mx-4 fs-5">
            <a href="#">{tryDemo}</a>
            <a href="#" className="mx-5">{LearnMore}</a>
        </div>
        <div className="m-2 p-2">
            <a href={Googleplay}><img src="Media/images/googlePlayBadge.svg" /></a>
            <a href={Appstore}><img src="Media/images/appStoreBadge.svg" style={{marginLeft:"30px"}}/></a>
        </div>
        </div>
    </div>
</div>
    )
}
export default LeftImage;
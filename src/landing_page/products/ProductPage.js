import React from "react";
import Hero from "./Hero";
import LeftImage from "./LeftImage";
import RightImages from "./RightImage";
import Universe from "./Universe";
function productPage() {
  return (
    <>
      <Hero></Hero>
      <LeftImage
        urlimg="Media/images/kite.png"
        productName="Kite"
        productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices. "
        tryDemo="Try demo "
        LearnMore="Learn more"
        Googleplay=""
        Appstore=""
      ></LeftImage>

       <RightImages
        listName="Console"
        listDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations. "
        link="Learn More"
        image="Media/images/console.png"
      ></RightImages>


      <LeftImage
        urlimg="Media/images/coin.png"
        productName="Coin"
        productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices. "
        tryDemo="Coin "
        LearnMore=""
        Googleplay=""
        Appstore=""
      ></LeftImage>

    <RightImages
        listName="Kite Connect API"
        listDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase.  "
        link="Kite Connect"
        image="Media/images/kiteconnect.png"
      ></RightImages>


      <LeftImage
        urlimg="Media/images/varsity.png"
        productName="Varsity mobile"
        productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go. "
        tryDemo=""
        LearnMore=""
        Googleplay=""
        Appstore=""
      ></LeftImage>
      <Universe></Universe>
    </>
  );
}
export default productPage;

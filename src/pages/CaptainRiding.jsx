import React, { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import CaptainDetails from "../components/CaptainDetails";
import RidePopUp from "../components/RidePopUp";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import FinishRide from '../components/FinishRide'
import driverLogo from '../assets/driverLogo.png'


const CaptainRiding = (props) =>{

    const [finishRidePanel, setFinishRidePanel] = useState(false)
    const finishRidePanelRef = useRef(null)
    const location = useLocation()
    const rideData = location.state?.ride


    useGSAP(function(){
        if(finishRidePanel){
            gsap.to(finishRidePanelRef.current,{
                transform :'translateY(0)'
            })
        }else{
            gsap.to(finishRidePanelRef.current,{
                transform :'translateY(100%)'
            })
        }
    },[finishRidePanel])

    return (
        <div className="h-screen relative">
            
            <div className="fixed p-4 top-0    flex items-center justify-between w-screen">
                <img className="w-42 h-40 " src={driverLogo} alt="" />
                <Link to='/captain-home' className=" h-10 w-10 bg-white flex items-center justify-center rounded-full">
                <i className="text-lg font-medium ri-logout-box-r-line"></i>
                </Link>
            </div>
            <div className="h-4/5">
                <img className="h-full w-full object-cover" src="https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif" alt="map" />
            </div>
            
            <div className="h-1/5 p-6 flex items-center justify-between relative bg-yellow-300"
            onClick={()=>{
                setFinishRidePanel(true)
            }}
            >
            <h5 className="p-1 text-center w-[95%] absolute top-0 " onClick={()=>{
                
            }} ><i className=" text-3xl text-gray-800 ri-arrow-up-wide-line"></i></h5>
                <h4 className="text-xl font-semibold"> 4  KM away</h4>
                <button className="bg-green-600 text-white font-semibold p-3 px-10 rounded-lg">Complete Ride</button>
            </div>
            <div ref={finishRidePanelRef}  className="fixed w-full z-10 bottom-0 translate-y-full  bg-white px-3 py-10 pt-12">
                <FinishRide 
                    ride={rideData}
                setFinishRidePanel={setFinishRidePanel} />
            </div>
        </div>
    )
}

export default CaptainRiding
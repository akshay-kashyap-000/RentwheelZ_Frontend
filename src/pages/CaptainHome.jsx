import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import CaptainDetails from "../components/CaptainDetails";
import RidePopUp from "../components/RidePopUp";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ConfirmRidePopUp from "../components/ConfirmRidePopUp";
import { useContext } from "react";
import { useEffect } from "react";
import { SocketContext } from "../context/SocketContext";
import { CaptainDataContext } from "../context/CaptainContext";
import axios from "axios";
import driverLogo from '../assets/driverLogo.png'

const CaptainHome = () => {

    const [ridePopupPanel, setRidePopupPanel] = useState(false)
    const [confirmRidePopupPanel, setConfirmRidePopupPanel] = useState(false)

    const ridePopupPanelRef = useRef(null)
    const confirmRidePopupPanelRef = useRef(null)
    const [ride, setRide] = useState(null)

    const { socket } = useContext(SocketContext)
    const { captain } = useContext(CaptainDataContext)

    useEffect(() => {
        socket.emit('join',{
            userId: captain._id,
            userType: 'captain'
        })

        const updateLocation = () =>{
            if(navigator.geolocation) {
                navigator.geolocation.getCurrentPosition((position) => {

                    // console.log(position.coords.latitude, position.coords.longitude)

                    socket.emit('update-location-captain',{
                        userId: captain._id,
                        location:{
                            ltd: position.coords.latitude,
                            lng: position.coords.longitude
                        }
                    })
                });
            }
        }
        const localInterval = setInterval(updateLocation, 10000)
        updateLocation()
        // return () => clearInterval(localInterval)
    })

    socket.on('new-ride', (data) => {
        // console.log('New ride request received:', data);
        setRide(data)
        setRidePopupPanel(true)
        // setConfirmRidePopupPanel(true)
    })

    async function confirmRide() {
        if (!ride || !ride._id) {
            console.error("No ride available to confirm.");
            return;
        }
        // Get the token from localStorage (ensure it's stored properly when the captain logs in)
        const token = localStorage.getItem('token');
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_BASE_URL}/ride/confirm`,
                {  
                    rideId: ride._id,
                    captainId: captain._id 
                },
                
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            console.log("Ride confirmed:", response.data);
            setRidePopupPanel(false);
            setConfirmRidePopupPanel(true);
        } catch (error) {
            console.error(
                "Error confirming ride:",
                error.response ? error.response.data : error.message
            );
        }
    }


    useGSAP(function(){
        if(ridePopupPanel){
            gsap.to(ridePopupPanelRef.current,{
                transform :'translateY(0)'
            })
        }else{
            gsap.to(ridePopupPanelRef.current,{
                transform :'translateY(100%)'
            })
        }
    },[ridePopupPanel])

    useGSAP(function(){
        if(confirmRidePopupPanel){
            gsap.to(confirmRidePopupPanelRef.current,{
                transform :'translateY(0)'
            })
        }else{
            gsap.to(confirmRidePopupPanelRef.current,{
                transform :'translateY(100%)'
            })
        }
    },[confirmRidePopupPanel])


    return (
        <div className="h-screen">
            <div className="fixed p-6 top-0  flex items-center justify-between w-screen">
                <img className='w-42 h-40  absolute left-3 top-1' src={driverLogo} alt="" />
                <Link to='/user/logout' className=" h-10 w-10 absolute right-8 top-16   bg-white flex items-center justify-center rounded-full">
                    <i  className="text-lg relative  right- font-medium ri-logout-box-r-line"></i>
                </Link>
            </div>
            <div className="h-3/5">
                <img className="h-full w-full object-cover" src="https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif" alt="map" />
            </div>
            <div className="h-2/5 p-6">
                <CaptainDetails />
            </div>
            <div ref={ridePopupPanelRef}  className="fixed w-full z-10 bottom-0 translate-y-full  bg-white px-3 py-10 pt-12">
                <RidePopUp 
                    ride={ride}
                    setRidePopupPanel={setRidePopupPanel} 
                    setConfirmRidePopupPanel={setConfirmRidePopupPanel}
                    confirmRide={confirmRide}
                />
                    
            </div>
            <div ref={confirmRidePopupPanelRef}  className="fixed w-full h-screen z-10 bottom-0 translate-y-full  bg-white px-3 py-10 pt-12">
                <ConfirmRidePopUp 
                    ride={ride}
                    setConfirmRidePopupPanel={setConfirmRidePopupPanel} 
                    setRidePopupPanel={setRidePopupPanel}
                />
            </div>
        </div>
    )
}

export default CaptainHome
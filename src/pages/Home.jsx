import React, { useContext, useEffect, useRef, useState } from "react";
import { useGSAP } from '@gsap/react';
import gsap from "gsap";
import 'remixicon/fonts/remixicon.css';
import LocationSearchPanel from "../components/LocationSearchPanel";
import VehiclePannel from "../components/VehiclePanel";
import ConfirmRide from "../components/ConfirmRide";
import LookingForDriver from "../components/LookingForDriver";
import WaitingForDriver from "../components/WaitingForDriver";
import axios from "axios";
import { SocketContext } from "../context/SocketContext";
import { UserDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import driverLogo from '../assets/driverLogo.png'

const Home = () => {
    const [pickUp, setPickUp] = useState('');
    const [destination, setDestination] = useState('');
    const [panelOpen, setPanelOpen] = useState(false);
    const panelRef = useRef(null);
    const vehiclePanelRef = useRef(null);
    const confirmRidePanelRef = useRef(null);
    const panelCloseRef = useRef(null);
    const vehicleFoundRef = useRef(null);
    const waitingForDriverRef = useRef(null);

    const [vehiclePanelOpen, setVehiclePanelOpen] = useState(false);
    const [confirmRidePannel, setConfirmRidePanel] = useState(false);
    const [confirmRidePopupPanel, setConfirmRidePopupPanel] = useState(false);
    const [vehicleFound, setVehicleFound] = useState(false);
    const [waitingForDriver, setWaitingForDriver] = useState(false);
    const [pickupSuggestions, setPickupSuggestions] = useState([]);
    const [destinationSuggestions, setDestinationSuggestions] = useState([]);
    const [activeField, setActiveField] = useState(null);
    const [fare, setFare] = useState({});
    const [vehicleType, setVehicleType] = useState(null);
    const [ride, setRide] = useState(null);

    const navigate = useNavigate();

    const {socket} = useContext(SocketContext);
    const {user} = useContext(UserDataContext);


    useEffect(() => {
        
        socket.emit("join", { userType: "user", userId: user._id });
    }, [user])

    socket.on('ride-confirmed', ride => {   

        setVehicleFound(false);
        setWaitingForDriver(true)

        setRide(ride)
    })

    socket.on('ride-started', ride => {
        setWaitingForDriver(false)
        navigate('/riding', { state: { ride } })
    })

    // Handler for pickup input
    const handlePickupChange = async (e) => {
        setPickUp(e.target.value);
        setActiveField("pickup");
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`,
                {
                    params: {address : e.target.value },
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );
            setPickupSuggestions(response.data.suggestions || []);
        } catch (error) {
            setPickupSuggestions([]);
            console.error('Error fetching pickup suggestions:', error);
        }
    };

    // Handler for destination input
    const handleDestinationChange = async (e) => {
        setDestination(e.target.value);
        setActiveField("destination");
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`,
                {
                    params: { address: e.target.value },
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );
            setDestinationSuggestions(response.data.suggestions || []);
        } catch (error) {
            setDestinationSuggestions([]);
            console.error('Error fetching destination suggestions:', error);
        }
    };

    // Handler for suggestion click
    const handleSuggestionClick = (suggestion) => {
        if (activeField === "pickup") {
            setPickUp(suggestion.place_name);
            setPickupSuggestions([]);
        } else if (activeField === "destination") {
            setDestination(suggestion.place_name);
            setDestinationSuggestions([]);
        }
    };

    const submitHandler = (e) => {
        e.preventDefault();
    };

    useGSAP(function () {
        if (panelOpen) {
            gsap.to(panelRef.current, {
                height: '70%',
                padding: 24,
            });
            gsap.to(panelCloseRef.current, {
                opacity: 1
            });
        } else {
            gsap.to(panelRef.current, {
                height: '0%',
                padding: 0,
            });
            gsap.to(panelCloseRef.current, {
                opacity: 0
            });
        }
    }, [panelOpen]);

    useGSAP(function () {
        if (vehiclePanelOpen) {
            gsap.to(vehiclePanelRef.current, {
                transform: 'translateY(0)'
            });
        } else {
            gsap.to(vehiclePanelRef.current, {
                transform: 'translateY(100%)'
            });
        }
    }, [vehiclePanelOpen]);
    useGSAP(function () {
        if (confirmRidePannel) {
            gsap.to(confirmRidePanelRef.current, {
                transform: 'translateY(0)'
            });
        } else {
            gsap.to(confirmRidePanelRef.current, {
                transform: 'translateY(100%)'
            });
        }
    }, [confirmRidePannel]);

    useGSAP(function () {
        if (vehicleFound) {
            gsap.to(vehicleFoundRef.current, {
                transform: 'translateY(0)'
            });
        } else {
            gsap.to(vehicleFoundRef.current, {
                transform: 'translateY(100%)'
            });
        }
    }, [vehicleFound]);

    useGSAP(function () {
        if (waitingForDriver) {
            gsap.to(waitingForDriverRef.current, {
                transform: 'translateY(0)'
            });
        } else {
            gsap.to(waitingForDriverRef.current, {
                transform: 'translateY(100%)'
            });
        }
    }, [waitingForDriver]);

    async function findTrip() {
        setVehiclePanelOpen(true);
        setPanelOpen(false);

        try {
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/ride/get-fare`, {
                params: {
                    pickup: pickUp,
                    destination
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            console.log("Fare response:", response.data);
            setFare(response.data.fare); // if you want to store it in state
        } catch (error) {
            // Print the error and the backend response if available
            console.error("Error fetching fare:", error);
            if (error.response) {
                console.error("Backend response:", error.response.data);
            }
        }
    }

    async function createRide() {
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/ride/create`, {
            pickup: pickUp,
            destination,
            vehicleType
        }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });
        console.log("Ride response:", response.data);
    }

    return (
        <div className=" h-screen relative overflow-hidden ">
            <img className='w-52 h-52  absolute left-3 top-1' src={driverLogo} /> 
            {/* <Link to={'/user/logout'} className='w-16 absolute left-5 top-5'>
                    <i  className="text-lg font-medium ri-logout-box-r-line"></i>
                </Link> */}
            <div className="h-screen w-screen ">
                <img className="h-full w-full object-cover" src="https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif" alt="map" />
            </div>
            <div className="flex flex-col justify-end  h-screen absolute top-0  w-full">
                <div className="h-[30%] p-6 bg-white relative">
                    <h5 ref={panelCloseRef} onClick={() => {
                        setPanelOpen(false)
                    }} className="absolute opacity:0 right-6 top-6 text-2xl">
                        <i className="ri-arrow-down-wide-line"></i>
                    </h5>
                    <h4 className="text-2xl font-semibold">Find a trip</h4>
                    <form onSubmit={submitHandler}>
                        <div className="line absolute h-16 w-1 top-[50%] -translate-y-1/2 left-10 bg-gray-700 rounded-full"></div>
                        <input
                            onClick={() => {
                                setPanelOpen(true);
                                setActiveField("pickup");
                            }}
                            value={pickUp}
                            onChange={handlePickupChange}
                            className="bg-[#eee] px-12 py-2 text-lg rounded-lg  w-full mt-5"
                            type="text"
                            placeholder="Add a pick-up location"
                        />
                        <input
                            onClick={() => {
                                setPanelOpen(true);
                                setActiveField("destination");
                            }}
                            value={destination}
                            onChange={handleDestinationChange}
                            className="bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-3"
                            type="text"
                            placeholder="Enter your destination"
                        />
                    </form>
                    <button 
                        onClick={findTrip}
                        className="bg-black text-white px-4 py-2 rounded-lg mt-5 w-full">
                        Find Trip
                    </button>
                </div>
                <div ref={panelRef} className="bg-white h-0 ">
                    <LocationSearchPanel
                        suggestions={activeField === "pickup" ? pickupSuggestions : destinationSuggestions}
                        setPickup={setPickUp}
                        setDestination={setDestination}
                        setPanelOpen={setPanelOpen}
                        setPickupSuggestions={setPickupSuggestions}
                        setDestinationSuggestions={setDestinationSuggestions}
                        activeField={activeField}
                    />
                </div>
            </div>
            <div ref={vehiclePanelRef} className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-12">
                <VehiclePannel
                    setVehicle={setVehicleType}
                    fare={fare} setConfirmRidePanel={setConfirmRidePanel} setVehiclePanelOpen={setVehiclePanelOpen} />
            </div>
            <div ref={confirmRidePanelRef} className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-6 pt-12">
                <ConfirmRide
                    createRide={createRide}
                    pickUp={pickUp}
                    destination={destination}
                    fare={fare}
                    vehicleType={vehicleType}
                    setConfirmRidePopupPanel={setConfirmRidePopupPanel}
                    setConfirmRidePanel={setConfirmRidePanel} setVehicleFound={setVehicleFound} />
            </div>

            <div ref={vehicleFoundRef} className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-6 pt-12">
                <LookingForDriver
                    createRide={createRide}
                    pickUp={pickUp}
                    destination={destination}
                    fare={fare}
                    vehicleType={vehicleType}
                    setVehicleFound={setVehicleFound} />
            </div>
            <div ref={waitingForDriverRef} className="fixed w-full z-10 bottom-0  bg-white px-3 py-6 pt-12">
                <WaitingForDriver 
                    ride={ride}
                    setVehicleFound={setVehicleFound}
                    setWaitingForDriver={setWaitingForDriver}
                    waitingForDriver={waitingForDriver} />
            </div>
        </div>
    );
};

export default Home;
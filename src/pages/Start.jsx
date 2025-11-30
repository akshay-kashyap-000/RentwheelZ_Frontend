import React from "react";
import { Link, Routes } from "react-router-dom";
import driverLogo from '../assets/driverLogo.png'

const Start = () => {
    return (
    <div >
        <div className='bg-cover bg-center bg-[url(https://img.freepik.com/free-photo/black-mini-coupe-road_114579-5056.jpg?t=st=1741290174~exp=1741293774~hmac=4af088fc1786029bb2f727264a16a1a2194cb35a4cc975a95eb88f60ff99a737&w=740)] h-screen pt-8  flex justify-between flex-col w-full'>
            <img className='w-32 h-40 ml-8' src={driverLogo}/>
            <div className="bg-white pb-7 py-4 px-4">
                <h2 className="text-[26px] font-bold">Get Started with RentWheelZ</h2>
                <Link to='/login' className="flex items-center justify-center w-full bg-black text-white py-3 rounded-lg mt-4">Continue</Link>
            </div>

        </div>
    </div>
    );
};

export default Start;
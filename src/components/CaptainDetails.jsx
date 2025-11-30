import React from "react";
import { useContext } from "react";
import { CaptainDataContext } from "../context/CaptainContext";
import { Link } from "react-router-dom";


const CaptainDetails = () =>{
    const { captain} = useContext(CaptainDataContext)
    // console.log(captain)

    if (!captain) {
        return <div>Loading captain data...</div>;
    }
    return (
        <div>
            <div className="flex items-center justify-between">
                    <div className="flex items-center justify-start gap-3">
                        <img className="h-10 w-10 rounded-full object-cover" src="https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/short/ai_face_generator/ai_face_generator/webp/thumb_image/002.webp" alt="" />
                        <h4 className="text-lg font-medium capitalise">{`${captain.fullname.firstname}  ${captain.fullname.lastname}`}</h4>
                    </div>
                    <div>
                        <h4 className="text-xl font-semibold">₹295.2</h4>
                        <p className="text-sm text-gray-600">Earned</p>
                    </div>
                </div>
                <div className="flex p-3 mt-8 bg-gray-200 rounded-xl justify-center gap-5 items-start">
                    <div className="text-center ">
                        <i className="text-3xl mb-2  font-thin ri-timer-2-line"></i>
                        <h5 className="text-lg font-medium">10.2</h5>
                        <p className="text-sm text-gray-600">Hours Online</p>
                    </div>
                    <div className="text-center ">
                        <i className="text-3xl mb-2  font-thin ri-speed-up-line"></i>
                        <h5 className="text-lg font-medium">10.2</h5>
                        <p className="text-sm text-gray-600">Hours Online</p>
                    </div>
                    <div className="text-center ">
                        <i className="text-3xl mb-2  font-thin ri-booklet-line"></i>
                        <h5 className="text-lg font-medium">10.2</h5>
                        <p className="text-sm text-gray-600">Hours Online</p>
                    </div>
                </div>
        </div>
    )
}

export default CaptainDetails
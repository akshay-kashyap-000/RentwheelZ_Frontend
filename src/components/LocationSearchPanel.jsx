import React from 'react';

const LocationSearchPanel = ({
    suggestions,
    setPanelOpen,
    setPickup,
    setDestination,
    setPickupSuggestions,
    setDestinationSuggestions,
    activeField
}) => {

    const handleSuggestionClick = (suggestion) => {
        if (activeField === 'pickup') {
            setPickup(suggestion.place_name);
            // setPickupSuggestions([]); // Clear pickup suggestions
        } else if (activeField === 'destination') {
            setDestination(suggestion.place_name);
            // setDestinationSuggestions([]); // Clear destination suggestions
            // setPanelOpen(false); // Close the panel
        }
        
    };

    return (
        <div>
            {suggestions && suggestions.length > 0 && (
                <div>
                    {suggestions.map((elem, idx) => (
                        <div
                            key={idx}
                            onClick={() => handleSuggestionClick(elem)}
                            className='flex gap-4 border-2 p-3 border-gray-50 active:border-black rounded-xl items-center my-2 justify-start hover:bg-gray-200 cursor-pointer'
                        >
                            <h2 className='bg-[#eee] h-8 flex items-center justify-center w-12 rounded-full'>
                                <i className="ri-map-pin-fill"></i>
                            </h2>
                            <h4 className='font-medium'>{elem.place_name}</h4>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default LocationSearchPanel;
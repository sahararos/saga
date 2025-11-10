import { useState } from "react";

type Props = {
    genre: string;
    textcolor: string;
}

function Pickgenrebutton({genre, textcolor} : Props) {
    const [isFilled, setIsFilled] = useState(false);
    
    const toggleFill = () => setIsFilled((prev) => !prev);
        console.log(genre);
    return (
        <>
                <button 
                    onClick={toggleFill} 
                    className={(isFilled ? "bg-black" : "border border-black") + " rounded-full px-4 py-2"}
                    style={isFilled ? { color:textcolor } : undefined}>
                        <p className="text-sm">{genre}</p>
                </button>
        </>
    )
}

export default Pickgenrebutton;
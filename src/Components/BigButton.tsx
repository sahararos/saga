import { useNavigate } from "react-router";

const BigButton = () => {
    const navigate = useNavigate();

    return (
        <>
        <button 
        className="bg-black rounded-3xl w-80 h-12"
        onClick={() => navigate("")}>
            <p className="text-white text-2xl">Áfram</p>
        </button>
        </>
    );
};

export default BigButton; 
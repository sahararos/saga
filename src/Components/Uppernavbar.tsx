import Sagalogo from "../../Pictures/saga-logo.svg";
import HamburgerMenu from "./Hamburgermenu";

const Uppernavbar = () => {
    return (
        <>
            <nav className="w-full flex justify-between items-center pl-4 pr-6 py-4">
                <img src={Sagalogo} alt="" />
                <HamburgerMenu />
            </nav>
        </>
    )
}

export default Uppernavbar;
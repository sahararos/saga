import HamburgerIcon from "../../Pictures/hamburger-icon.svg"
import HamburgerX from "../../Pictures/hamburger-x.png"
import { useState } from "react"
import ListGroup from "./ListGroup"

function HamburgerMenu () {
    const [isOpen, setIsOpen] = useState(false)
    function openBurger() {
        setIsOpen(true);        
    }
    function closeBurger() {  
            setIsOpen(false);
    }

    return (
        <>
            <img onClick={openBurger} className={isOpen? "hidden" : "flex"} src={HamburgerIcon} alt="" />
            <div className={isOpen? "flex-col" : "hidden"}>
                <img onClick={closeBurger} src={HamburgerX} alt="" />
                <ListGroup /> 
            </div>
             
        </>
    )
}


export default HamburgerMenu;
import Arrowicon from "../../Pictures/arrow-icon.svg";
import Button from "./Button"

const Suggestedbooks = () => {
    return (
        <>
            <div className="w-full">
                 <div className="w-full flex justify-between items-center pr-6 py-4">
                    <h1 className="pb-2 text-2xl">Mælt með fyrir þig</h1>
                    <img src={Arrowicon} alt="" />
                </div>
                <Button genre="Fantasy" />
            </div>
        </>
    )
}



export default Suggestedbooks;
import Bookgenrebutton from "./Bookgenrebutton";
import Arrowicon from "../../Pictures/arrow-icon.svg";

const Bookgenreslider = () => {
    return (
        <>
            <div className="w-full">
                <div className="w-full flex justify-between items-center pr-6 py-4">
                    <h1 className="pb-2 text-2xl">Bókaflokkar</h1>
                    <img src={Arrowicon} alt="" />
                </div>
                <div className="flex gap-4">
                    <Bookgenrebutton Genre={"Skáldsögur"} />
                    <Bookgenrebutton Genre={"Fantasía"} />
                    <Bookgenrebutton Genre={"Háttatími"} />
                    <Bookgenrebutton Genre={"Ráðgátur"} />
                    <Bookgenrebutton Genre={"Ljóð"} />
                    <Bookgenrebutton Genre={"Ofurhetjur"} />
                    <Bookgenrebutton Genre={"Skólasögur"} />
                </div>
            </div>
        </>
    )
}

export default Bookgenreslider;
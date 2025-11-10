import Booksreadicon from "../../Pictures/booksread-icon.svg";

type Props = {
    Counter: number;
}

const Bookcounter = ({Counter} : Props) => {
    return (
        <>
            <div className="flex justify-center items-start gap-4">
                <div className="flex gap-4">
                    <img src={Booksreadicon} alt="" />
                    <div className="flex gap-2">
                        <p className="text-4xl">{Counter}</p>
                        <p className="text-base leading-5">
                            bækur
                            <br />
                            lesnar
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Bookcounter;
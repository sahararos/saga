import Usericon from "../../Pictures/user-icon.svg";

type Props = {
    Username: string;
}


const Userinfo = ({Username} : Props) => {
    return (
        <>
            <div className="flex flex-col items-center justify-center">
                <img src={Usericon} alt="" />
                <p className="pt-4 text-2xl">{Username}</p>
            </div>
        </>
    )
}

export default Userinfo;
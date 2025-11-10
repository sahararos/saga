import BigSagaLogo from "../../Pictures/big-saga-logo.svg";

const LogoHeader1 = () => {
    return (
        <>
            <div className="mb-12 mt-24">
                <div className="flex items-center justify-center">
                    <img src={BigSagaLogo} alt="" />
                </div>
                <div className="flex items-center justify-center">
                    <h1 className="text-2xl pt-4">Veldur flokka</h1>
                </div>
            </div>
        </>
    )
}

export default LogoHeader1;
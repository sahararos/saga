type Props = {
    genre: string,
    fillColor?: string
}

function Button({genre, fillColor}:Props) {
    return(
        <>   
            <button className={"color-btn text-[#DE8417] text-sm font-[Poppins] w-[clamp(8.18rem,20vw,12rem)] h-[2.56rem] rounded-3xl border border-[#DE8417] md:text-xl " + (fillColor==="orange"? "bg-amber-500 text-white":"") }>
                {genre}
            </button>
        </>
    )
};



export default Button;
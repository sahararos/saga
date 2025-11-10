type Props = {
    Genre: string
}

function Bookgenrebutton({Genre} : Props) {
    return(
        <>
            <button className="bg-black rounded-lg py-4 min-w-24">
                <p className="text-white text-sm">{Genre}</p>
            </button>
        </>
    )
}

export default Bookgenrebutton;
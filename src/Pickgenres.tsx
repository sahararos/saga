import Pickgenrebutton from "./Components/Pickgenrebutton";
import BigButton from "./Components/BigButton"; 
import LogoHeader1 from "./Components/LogoHeader1";
import { RED, YELLOW, GREEN, BLUE, PURPLE } from "./Constants";

function Pickgenres() {
  const genres = [
    "Glæpasögur", "Skáldsögur", "Teiknimyndasögur", "Klassík", "Spennusögur", "Ævisögur", "Ævintýri", "Háttatími", "Fræðibækur", "Vísindaskáldskapur", "Fantasíu", "Sögulegur", "Ráðgátur", "Þjóðsögur"
  ]

  const colors = [RED, YELLOW, GREEN, BLUE, PURPLE]
  
  return (
    <>
        <LogoHeader1 />
        <div className="flex justify-center items-center">
            <div className="flex flex-wrap w-[337px] gap-3">
              {genres.map(function(genre, index){
                console.log(genre);
                return (
                  <Pickgenrebutton genre={genre} textcolor={colors[index%5]} />
                )
              })  
              }
            </div>
        </div>
        <div className="flex justify-center items-center mt-12">
            <a href="/">
              <BigButton />
            </a>
        </div> 
    </>
  )
}


export default Pickgenres;
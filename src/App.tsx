import Bookcounter from "./Components/Bookcounter";
import Bookgenreslider from "./Components/Bookgenreslider";
import Suggestedbooks from "./Components/Suggestedbooks";
import Uppernavbar from "./Components/Uppernavbar";
import Userinfo from "./Components/Userinfo";



const data = [
  {
    userName: "Melódía",
    BooksRead: 45
  },
  {
    userName: "Jakub",
    BooksRead: 1
  },
]

function App () {
  return (
    <>
    <body className="min-h-screen bg-[#FBFBFB]">
        <Uppernavbar />
        {/* User photo and name */}
        <div className="py-10">
            <Userinfo Username={"Melódía Máney"} />
        </div>
        <Bookcounter Counter={data[0].BooksRead}/>
        <div className="ml-8 mt-15">
            <Bookgenreslider />
        </div>
        <div className="ml-8 mt-8">
            <Suggestedbooks />
        </div>
    </body>
    </>
  )
};



export default App
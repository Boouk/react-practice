import Searchbar from "../components/searchbar"

function Home(){
    return(
       <nav className="bg-gray-800 p-4">
  <div className="container mx-auto flex items-center justify-between">
    <div className="text-white text-lg font-bold">User Directory</div>
    <div>
      <Searchbar />
    </div>
  </div>
</nav>

    )
}
export default Home
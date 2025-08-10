
import { Search } from "lucide-react"


export function SearchForm({handleSubmit,setQuery,query,setPage}){
    return(
     <form onSubmit={handleSubmit} className="w-full">
        <div className="bg-orange-300 rounded-xl flex p-1 gap-4 pr-4 w-full">
            <input
            type="text"
            className="rounded-lg bg-white flex-1 p-1 focus:outline-0 pl-2"
            value={query}
            onChange={(e)=>
                {
                setPage(1)
                setQuery(e.target.value)}}
            />
            <button
            className="text-white cursor-pointer"
            type="submit"
            >
            <Search />
            </button>
        </div>
        </form> 
    )
}
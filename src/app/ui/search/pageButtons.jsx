export default function PageButtons({pages,currentPage,handlePageChange}){
    return(
        <div className="flex mt-5 ">
            {Array.from({length:pages}).map((empty,index)=>(
                <button 
                key={index}
                className={`cursor-pointer rounded px-3 py-1 ${currentPage==index+1 ? 'bg-gray-500 text-black' : 'text-blue-750'}`}
                onClick={(e)=>handlePageChange(e)}>{index+1}</button>
            ))}
        </div>
    )
}
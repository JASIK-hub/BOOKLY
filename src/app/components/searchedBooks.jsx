import { useSearchStore } from "../store/searchStore"
import Image from "next/image"
import SkeletonSearch from "../ui/skeleton/skeletonSearch"
import Link from "next/link"
import PageButtons from "../ui/search/pageButtons"
import {useSearchPagination} from "../hooks/searchPagination"


export default function DisplayBooks() {
    const {data,isFetching}=useSearchStore()
    const {currentBooks,pages,handlePageChange,currentPage}=useSearchPagination(data)
   
    return (
        <section className="bg-white p-8 w-full mt-5">   
        <h1 className="text-3xl font-medium text-gray-700">Search Books</h1>
            <SkeletonSearch isFetching={isFetching} data={data}/>
            {data &&
            <div className=" mt-10">
                <p>{data.docs.length} books</p>
            </div>}
            
          {data &&
          currentBooks.map((book) => (

              <div key={book.key} className="bg-gray-100 rounded p-5 flex items-start gap-5 mt-5">
                {book.cover_i ? 
                    <Image
                    src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                    alt='book cover'
                    width={100}
                    height={180}
                    className="rounded"/>
                : (<div className="w-[100px] h-[180px] rounded bg-gray-300 flex items-center justify-center">no cover</div>)
                }
                    <div className="flex justify-between w-full items-center">
                        <div className="flex flex-col gap-5">
                            
                            <div className="flex flex-col">
                                <h3 className="text-xl">{book.title}</h3>
                                <span className="mt-4">by <Link href=''className='text-blue-500'>{book.author_name} </Link></span>
                                <p>First published in - {book.first_publish_year}</p>
                            </div>
                            <p>Existing editions count - {book.edition_count}</p>
                    </div>
                    <Link href=''className="bg-blue-500 px-3 py-3 rounded text-white">Check Out</Link>
                  </div>
              </div>
                
             
          ))}  
          <PageButtons 
          pages={pages}
          currentPage={currentPage}
          handlePageChange={handlePageChange}
          />
        </section>
    )
}

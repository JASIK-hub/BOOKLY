'use client'
import { useState } from "react"

export function useSearchPagination(data){
    const [currentPage,setCurrentPage]=useState(1)
    const booksOnPage=20        
    const pages=Math.ceil(data?.docs.length/booksOnPage)

    const startBooks=(currentPage-1)*booksOnPage
    const endingBooks=booksOnPage+startBooks
    const currentBooks=data?.docs.slice(startBooks,endingBooks)

     function handlePageChange(e){
        const clickedPage=Number(e.target.textContent)
        setCurrentPage(clickedPage)
    }
    return {currentBooks,pages,handlePageChange,currentPage}
}
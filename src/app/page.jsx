'use client'
import {QueryClient, QueryClientProvider } from "@tanstack/react-query"
import Header from "./components/header"
import { useEffect,useState } from "react"
import Page from "./components/mainPage"
import DisplayBooks from '@/app/components/searchedBooks'
const queryClient=new QueryClient()

export default function Home() {
    const [searchedBooks,setSearchedBooks]=useState(false)
    useEffect(() => {
      document.body.classList.add("home") ///login home стиль өзгерту үшін
    return () => {
      document.body.classList.remove("home")
    }
  }, [])
 return(
    <QueryClientProvider client={queryClient}>
        <Header setSearchedBooks={setSearchedBooks}/> 
        {searchedBooks ? 
        <DisplayBooks />
         : <Page/> }
        
    </QueryClientProvider>
 )
}

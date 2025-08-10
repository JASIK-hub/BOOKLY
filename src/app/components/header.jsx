'use client'
import SearchProducts from "../ui/search/search";
import UserAuth from "../ui/userAuth/userAuth";
import Link from "next/link";
import {useHeaderTokenAuth} from "../hooks/headerTokenAuth";



export default function Header({setSearchedBooks}) {
  const {userName}=useHeaderTokenAuth()
  
  const tabs = [
    { name: "About Us", link: "/about" },
    { name: "Profile", link: "/profile" },
    { name: "Contacts", link: "/Contacts" },
  ];

  return (
    <>
      <header className="flex-col items-center  gap-10 ">
        <div className="flex justify-between items-center">
          <span onClick={()=>setSearchedBooks(false)} className="cursor-pointer text-white font-bold text-3xl italic">BOOKLY</span>
          <div className="flex w-50 justify-between">
            {tabs.map((tab) => (
              <Link
                key={tab.name}
                href={tab.link}
                className="flex flex-col items-center "
              >
                <p className="text-sm text-white">{tab.name}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="flex mt-5 items-center gap-2">
          <SearchProducts setSearchedBooks={setSearchedBooks}/>
          <UserAuth userName={userName}/>
          
        </div>
      </header>
    </>
  );
}

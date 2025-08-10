import Link from "next/link";
export default function UserAuth(userName){
    let Name=userName.userName
    async function handleLogOut(){
      localStorage.clear()
      window.location.reload()
    }
    if(Name){
        return(
          <div className="flex gap-2 items-center">
            <p>Welcome,</p>
             <Link className='text-blue-700 text-xl' href='/user/profile'>{Name}</Link>
             <button className='cursor-pointer bg-red-700 w-full px-4 rounded text-white'onClick={()=>handleLogOut()}>Log Out</button>
          </div>   
        )
    }
  
    return(
        <div className="flex gap-2">
            <Link href="/login" className="w-20 text-center p-2 font-medium">
              Log in
            </Link>
            <Link
              href="/signup"
              className="w-20 text-center p-2 bg-blue-300 rounded"
            >
              Sign Up
            </Link>
          </div>
    )
}
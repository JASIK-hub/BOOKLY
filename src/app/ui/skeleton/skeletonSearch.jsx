export default function SkeletonSearch({isFetching,data}){
    if(isFetching || !data){
        return <RenderSkeleton/>
    }
    
}
export function RenderSkeleton(){
    return(
        <div className="flex-col gap-3 flex-wrap">
                {Array.from({length:10}).map((empty,index)=>(   
                    <div key={index} 
                    className="bg-gray-300 w-full h-[300px] rounded animate-pulse mt-2"/>
                ))}
            </div>
       
    )
}


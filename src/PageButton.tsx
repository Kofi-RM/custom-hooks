type PageButtonProp = {
    totalPages:number
     handler: (page:number) =>  void
     activePage:number
}

export default function PageButton({totalPages, handler, activePage}:PageButtonProp) {

    return (
        <div className = "flex-1">
        
        {Array.from({length: totalPages}, (_, i) => { 
        const page = i + 1;
        return (
            <button  value = {i+ 1} onClick = {() => handler(page)} className = {`mx-2 w-10 border hover:cursor-pointer hover:bg-gray-300 ${activePage === page ? "bg-blue-700": ""}`}key = {i + 1000}>{i + 1}</button>
        )})}
        </div>
    )
}
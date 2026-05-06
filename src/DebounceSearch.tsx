type SearchProp = {
    input:string
}

export default function DebounceSearch({input}:SearchProp) {

    return (
        <>
         {Array.from({length: 3}, (_, i) => { 
        
        return (
            <p>Result {i + 1} for: {input}</p>
        )
         })}
        </>
    )
}
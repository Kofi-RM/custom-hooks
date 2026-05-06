import { useEffect, useRef, useState } from "react";
import useDebounce from "./useDebounce";
import DebounceSearch from "./DebounceSearch";
export default function DebounceDemo() {

    const [delay, setDelay] = useState(500)
    const [input ,setInput] = useState("")
    
    const isEmpty = input === ""


   
    

    const changeDelay = (event:React.ChangeEvent<HTMLInputElement>) => {
        let p = parseInt(event.target.value, 10)
 
        if (p < 0) p = 100;
        setDelay(p)
    }

    const changeInput = (event:React.ChangeEvent<HTMLInputElement>) => {
        setInput(event.target.value)
    }

    const debounceProps = {
        input,
        delay
    }
    const debounce = useDebounce(debounceProps)
    console.log(debounce.debounceValue)
    return (
        <>
        <h1>Debounce Demo</h1>

        <div>
            <p>Debounce Delay (ms):</p>
            <input  className= "m-4" onChange= {changeDelay} placeholder={JSON.stringify(delay)} type = "number" value = {delay} step={100}></input>
        </div>
        <div>
             <input className= "w-120 m-4" onChange={changeInput} type="string" value = {input} placeholder="Type anything"></input>
             <p>Current Input: {input}</p>
             <p>Debounce Value (after {delay} ms delay): {debounce.debounceValue}</p>
        </div>
        <div>
         <p>{debounce.isLoading ? "Searching..." : "Simulated Search Results:"}</p>   
            {isEmpty ? <p>Type to see results</p>: <DebounceSearch input = {debounce.debounceValue}/> }
        </div>
        </>
    )
}
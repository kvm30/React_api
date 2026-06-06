import { useState } from "react";
import "../pages/Contador.css"

export default function Contador(){

    const [contador,setContador] = useState(0);
    
    return (

        <div className="contador">
            <h2>{contador}</h2>
            
            <button onClick={() => setContador(contador+1)}>
                +
            </button>

            <button onClick={() => setContador(contador-1)}>
                -
            </button>

            <button onClick={()=> setContador(0)}>
                Reset
            </button>

        </div>
    );

}
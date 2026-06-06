import "../pages/Formulario.css";
import { useState } from "react";

export default function Formulario(){

    const [nombre,setNombre] = useState("");
    const [apellido,setApellido] = useState("");
    const [email,setEmail] = useState("");
    const [edad,setEdad] = useState("");
    const [peso,setPeso] = useState("");
    const [genero,setGenero] =useState("");

    const enviarFormulario = (e) => {
        e.preventDefault();


    console.log({
        nombre,
        apellido,
        email,
        edad,
        peso,
        genero
    });

    };


    return(
        <div className="formulario">
            <h1>Formulario</h1>

            <form onSubmit={enviarFormulario} >

                <input                
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}         
                />

                <input                
                    type="text"
                    placeholder="Apellido"
                    value={apellido}
                    onChange={(e) => setApellido(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Edad"
                    value={edad}
                    onChange={(e) => setEdad(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Peso"
                    value={peso}
                    onChange={(e) => setPeso(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Genero"
                    value={genero}
                    onChange={(e) => setGenero(e.target.value)}
                />

                <button type="submit">
                    Enviar
                </button>
            </form>
        </div>
        );
    
    
};


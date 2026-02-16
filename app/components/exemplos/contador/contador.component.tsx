"use client";

import { useState } from "react";

export function Contador(props: any) {
    //let valor = 100;
    const [valor, setValor] = useState(props.inicial ?? 0)

    function incrementar() {
        setValor(valor + 1);
        console.log(valor)
    }

    function decrementar() {
        setValor(valor - 1);
        console.log(valor)
    }

    return (
        <div className="flex flex-col items-start gap-4">
            <span className="text-3xl font-black">{valor}</span>
            
            <div className="flex gap-4">
                <button className="button" onClick={() => incrementar()}>
                    Adicionar
                </button>
                <button className="button" onClick={() => decrementar()}>
                    Subtratir
                </button>
            </div>
            
        </div>
    );
}
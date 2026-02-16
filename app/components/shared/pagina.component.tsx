
import Link from "next/link";
import { Titulo } from "./titulo.component";
import { Menu } from "./menu.component";

export function Pagina(props: any) {
    return (
        <div className="flex min-h-screen">
            <aside className="flex flex-col gap-6 bg-zinc-800 w-64 p-6">
                <h2 className="text-lx font-black">Logo</h2>
                <Menu/>
            </aside>
            <main className="flex-1 flex flex-col gap-6 p-6">
                <Titulo
                    principal={props.titulo ?? "Titulo padrão"}
                    secundario={props.subtitulo ?? "Subtítulo padrão"}
                />

                <div>{props.children}</div>
              
            </main>
        </div>  
    )
}
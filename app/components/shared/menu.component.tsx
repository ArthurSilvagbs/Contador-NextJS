import Link from "next/link";
import { MenuItem } from "./menu-item.component";

export function Menu() {
    return (
        <ul>
            <MenuItem link="/" titulo="Início" />
            <MenuItem link="/contador" titulo="Contador" />
            <MenuItem link="/todo" titulo="Lista de Tarefas" />
        </ul>
    ) 
}
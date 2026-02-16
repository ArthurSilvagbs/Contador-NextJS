import Link from "next/link";

export function MenuItem(props: any) {
    return (
        <Link href={props.link}>
            <li className="px-4 py-2 hover:bg-white/10 rounded-lg">{props.titulo}</li>
        </Link>
    )
}
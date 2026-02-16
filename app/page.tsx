import { Contador } from "./components/exemplos/contador/contador.component";
import { Pagina } from "./components/shared/pagina.component";
import { Titulo } from "./components/shared/titulo.component";

export default function Home() {
  return (
    <Pagina titulo="Página Incial" subtitulo="Bem vindo à nossa aplicação!">
      <span>Corpo 1</span>
      <span>Corpo 2</span>
      <span>Corpo 3</span>
    </Pagina>
  )

  
  
}

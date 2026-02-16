import { Contador } from "../components/exemplos/contador/contador.component";
import { Pagina } from "../components/shared/pagina.component";
import { Titulo } from "../components/shared/titulo.component";

export default function ContadorPage() {
    return (
        <Pagina titulo="Contador" subtitulo="Exemplo de contador">
            <span>Conteúdo do contador será implementado aqui</span>
            <Contador inicial={10} />
            <Contador inicial={100} />
            <Contador inicial={1000} />
        </Pagina>
  );

//   return (
//     <div className="flex flex-col gap-10 p-10">
//       <Titulo 
//         principal="Tela inicial"
//         secundario="Bem-Vindo à nossa aplicação!"
//       />

//       <Contador inicial={10}/>

//       <Contador inicial={10}/>
//     </div>
//   )
}
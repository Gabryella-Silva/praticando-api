import { useState} from "react";

//dados vindos da api
interface Post{
    id:number;
    title: string;
    body:string;
}

export default function App(){

  //armazenar os dados da API
  const[post, setPost] = useState<Post[]>([]);

  //consumo da Api
  const buscarPosts = async ()=> {

    //enviar a requisição http para o web service
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts"
    );

    //converção da resposta da api para Json
    const dados: Post[] = await response.json();

    //atualizar o estado dos meus dados
    setPost(dados);
  };

  return(
    <div>
       <h1> Consumo de API</h1>
       {/* dispara a requisição da api */}
       <button onClick={buscarPosts}> 
          Buscar Posts
       </button>

       <ul>
        {post.map(posts => (
          <li key={posts.id}>
            
            <p> {posts.id}</p>
            <strong> {posts.title} </strong>
            <p> {posts.body} </p>

          </li>
        ))}
       </ul>
    </div>
  )
}
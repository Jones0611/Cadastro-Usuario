import "./style.css";
import Trash from "../../assets/lata-de-lixo.png";
import { use } from "react";

function Home() {
  const users = [
    {
      id: "41c8f4c1fr",
      name: "Rodolfo",
      age: "25",
      email: "bolinhadegolfe@gmail.com",
    },
    {
      id: "41cjfiurfr",
      name: "Leoncio",
      age: "45",
      email: "bolinhadegoolfe@gmail.com",
    },
    {
      id: "41c8f441fr",
      name: "Zeca Urubu",
      age: "38",
      email: "zeca@gmail.com",
    },
  ];
  return (
    <div className="container">
      <form action="">
        <h1>Cadastro de Usuário</h1>
        <input placeholder="Nome" name="nome" type="text" />
        <input placeholder="Idade" name="idade" type="number" />
        <input placeholder="Email" name="email" type="email" />
        <button type="button">Cadastrar</button>
      </form>
      {users.map((user) => (
        <div key={user.id} className="card">
          <div>
            <p>
              Nome: <spam>{user.name}</spam>
            </p>
            <p>
              Idade: <spam>{user.age}</spam>
            </p>
            <p>
              Email: <spam>{user.email}</spam>
            </p>
          </div>
          <button>
            <img src={Trash} alt="" />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;

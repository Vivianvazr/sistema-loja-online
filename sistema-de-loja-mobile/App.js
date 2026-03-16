import React, { useState } from 'react';
import Login from './sistemaLoja/Login';
import Lista from './sistemaLoja/Lista';
import Admin from './sistemaLoja/Admin';
import Carrinho from './sistemaLoja/Carrinho';
import CadastroDeClientes from './sistemaLoja/CadastroDeClientes';

export default function App() {

  const [tela, setTela] = useState("login");
  const [usuario, setUsuario] = useState("");

  if (tela === "login")
    return (
      <Login
        irParaLista={() => setTela("lista")}
        irParaAdmin={() => setTela("admin")}
        irParaCadastro={() => setTela("cadastro")}
        setUsuario={setUsuario}
      />
    );

  if (tela === "cadastro")
    return <CadastroDeClientes voltar={() => setTela("login")} />;

  if (tela === "admin")
    return <Admin voltar={() => setTela("login")} />;

  if (tela === "lista")
    return <Lista usuario={usuario} irCarrinho={() => setTela("carrinho")} sair={() => setTela("login")} />;

  if (tela === "carrinho")
    return <Carrinho usuario={usuario} voltar={() => setTela("lista")} />;
}
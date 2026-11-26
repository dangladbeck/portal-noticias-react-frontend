import { useEffect, useState } from "react";
import MenuAdm from "../components/MenuAdm";
import useAdministrador from "../hooks/useAdministrador_pg";
import { useNavigate } from "react-router";
import useLogin from "../hooks/useLogin_pg";
import type Administrador from "../interfaces/Administrador";

function TelaListaAdm() {
    const {verificarUsuarioLogado} = useLogin();

    const {buscarAdministradores, excluirAdministrador} = useAdministrador();
    const [listaAdministradores, setListaAdministadores] = useState<Administrador[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        verificarUsuarioLogado();

        buscarAdministradores().then((dados:Administrador[]) => {
            setListaAdministadores(dados);
        });
    });

    return(
        <>
            <MenuAdm/>
            <main id="conteudoPrincipal">
                <h1>Lista de Administradores</h1>
                <table>
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>e-Mail</th>
                            <th colSpan={2}>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {listaAdministradores.map((adm) => (
                            <tr key={adm.id}>
                                <td>{adm.nome}</td>
                                <td>{adm.email}</td>
                                <td><button onClick={()=>{
                                    navigate("/telaCadastroAdm", {state: {adm}});
                                }}>Alterar</button></td>
                                <td>
                                    <button onClick={()=>{
                                        const confirmar = window.confirm("Excluir administrador " + adm.nome + "?");
                                        if (confirmar) {
                                            excluirAdministrador(adm.id);
                                            buscarAdministradores().then((dados:Administrador[]) => {
                                                setListaAdministadores(dados);
                                            });
                                        }
                                    }}>Excluir</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </main>
        </>
    );
}

export default TelaListaAdm;
import { useState } from "react";
import { useNavigate } from "react-router";
import type Noticia from "../interfaces/Noticia";
import axios from "axios";

function useNoticia() {
    const [id, setId] = useState("");
    const [titulo, setTitulo] = useState("");
    const [data, setData] = useState("");
    const [conteudo, setConteudo] = useState("");
    const [mensagem, setMensagem] = useState("");
    const navigate = useNavigate();
    const API = "http://localhost:3000/noticias"; // endereço da API

    async function cadastrarNoticia(event:React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            // Enviar os dados para o servidor
            const resposta = await axios.post(API, {titulo, data, conteudo});
            setMensagem(resposta.data.mensagem);
            setTimeout(() => {
                limparCampos();
            }, 2000);
        } catch (error) {
            console.log(error);
            setMensagem("Erro ao cadastrar notícia : " + error);
        }
    }

    function limparCampos() {
        setId("");
        setTitulo("");
        setData("");
        setConteudo("");
        setMensagem("");
    }

    function buscarNoticia(): Noticia[] {
        const listaNoticias = JSON.parse(localStorage.getItem("listaNoticias") || "[]");
        return listaNoticias;
    }

    function excluirNoticia(id:string) {
        
    }

    function alterarNoticia(event:React.SubmitEvent<HTMLFormElement>, id:string) {
        event.preventDefault();

        
    }


    return ({
        id, setId,
        titulo, setTitulo,
        data, setData,
        conteudo, setConteudo,
        mensagem, setMensagem,
        cadastrarNoticia,
        buscarNoticia,
        excluirNoticia,
        alterarNoticia
    });
}

export default useNoticia;
import { useState } from "react";
import axios from "axios";

interface DadosFormulario {
    nome: string;
    link: string;
    turma: string;
}

function Formulario() {
    const [nome, setNome] = useState<string>("");
    const [link, setLink] = useState<string>("");
    const [turma, setTurma] = useState<string>("");
    const [enviando, setEnviando] = useState<boolean>(false);
    const API_URL = "https://server-for-forms-zqx1.onrender.com/submit";

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!nome || !link || !turma) {
            alert("Por favor, preencha todos os campos.");
            return;
        }
        setEnviando(true);
        const dados: DadosFormulario = { nome: nome, link: link, turma: turma };
        try {
            const response = await axios.post(API_URL, dados);
            alert("Formulário enviado com sucesso!");
            console.log("Resposta do servidor:", response.data);
            setNome("");
            setLink("");
            setTurma("");
        }
        catch (error) {
            console.error("Erro ao enviar o formulário:", error);
            alert("Ocorreu um erro ao enviar o formulário. Tente novamente.");
        } finally {
            setEnviando(false);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="nome">Nome</label>
                    <input
                        type="text"
                        id="nome"
                        value={nome}
                        onChange={(e:React.ChangeEvent<HTMLInputElement>) => setNome(e.target.value)}
                        disabled={enviando}
                    />
                </div>
                <div>
                    <label htmlFor="link">Link do Projeto</label>
                    <input
                        type="text"
                        id="link"
                        value={link}
                        onChange= {(e:React.ChangeEvent<HTMLInputElement>) => setLink(e.target.value)}
                        disabled={enviando}
                    />
                </div>
                <div>
                    <label htmlFor="turma">Turma</label>
                    <input
                        type="text"
                        id="turma"
                        value={turma}
                        onChange={(e:React.ChangeEvent<HTMLInputElement>) => setTurma(e.target.value)}
                        disabled={enviando}
                    />
                </div>
                <button type="submit" disabled={enviando}>
                    {enviando ? "Enviando..." : "Enviar"}  
                </button>
            </form>

        </div>
    );
};
export default Formulario;


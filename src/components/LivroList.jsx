import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import api from "../services/api"

export default function LivroList() {
    // Armazenar a lista de livros
    const [livros, setLivros] = useState([])
    
    // Será execultado quando a pagina for carregada
    useEffect(() => {
        carregarLivros()
    }, [])

    // Função para buscar a lista de livros do beackend
    const carregarLivros = async() => {
        const resposta = await api.get("/livros")
        setLivros(resposta.data)
    }

    return (
        <div className="container card p-0 mt-5">
            <div className="card-header text-center">
                <h4>Livros no catálogo</h4>
            </div>
            <div className="card-body d-flex justify-content-center">
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Titulo</th>
                            <th>Páginas</th>
                            <th>Categoria</th>
                            <th>Descrição</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {livros.map((livro) => (
                            <tr key={livro.id}>
                                <td>{livro.id}</td>
                                <td>{livro.titulo}</td>
                                <td>{livro.paginas}</td>
                                <td>{livro.categoria}</td>
                                <td>{livro.descricao}</td>
                                <td>
                                    <div className="btn-group">
                                        <Link className="btn btn-sm btn-primary m-1" to={`/editar/${livro.id}`}>Editar</Link>
                                        <Link className="btn btn-sm btn-danger m-1">Excluir</Link>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

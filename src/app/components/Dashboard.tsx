"use client";

import "./dashboard.css";
import Link from "next/link";
import Loader from "./loader";
import { useHeroes } from "../context/HeroesContext";

export default function Dashboard() {
    const { heroes, favorites, loading, erro, isOwner, apagarHeroi, toggleFavorito } = useHeroes();

    return (
        <section className="dashboard">
            {loading && <Loader />}
            <h2>Dashboard</h2>

            {erro && <p className="erro-api" role="alert">{erro}</p>}

            {/* Ficha 7, B.15 - a lista de outro utilizador é só de leitura */}
            {!isOwner && <p className="aviso-leitura">Está a ver a lista de outro utilizador: as ações estão desativadas.</p>}

            {/* Ficha 6, ponto 5 */}
            <div className="dashboard-topo">
                {isOwner ? (
                    <Link href="/dashboard/new" className="btn">Adicionar Super-Herói</Link>
                ) : (
                    <button className="btn" disabled>Adicionar Super-Herói</button>
                )}
            </div>

            <div className="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Imagem</th>
                        <th>Nome</th>
                        <th>Superpoder</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {heroes.map((hero) => {
                        const isFavorito = favorites.includes(hero.id);
                        return (
                            <tr key={hero.id}>
                                <td>{hero.id}</td>
                                <td>
                                    {/* eslint-disable-next-line @next/next/no-img-element -- imagens externas de vários sites */}
                                    <img src={hero.image} alt={hero.name} />
                                </td>
                                <td>{hero.name}</td>
                                <td>{hero.superpower || "N/D"}</td>
                                <td className="acoes-coluna">
                                    {/* 8b. Eliminar o herói (e dos favoritos) */}
                                    <button className="btn btn-danger" disabled={!isOwner} onClick={() => apagarHeroi(hero.id)}>Eliminar</button>
                                    {/* 8c. Marcar / remover favorito */}
                                    <button className={isFavorito ? "btn btn-favorito" : "btn"} disabled={!isOwner} onClick={() => toggleFavorito(hero.id)}>
                                        {isFavorito ? "Remover Favorito" : "Adicionar Favorito"}
                                    </button>
                                    {/* 8d. Editar (Ficha 6: abre o formulário em modo edição) */}
                                    {isOwner ? (
                                        <Link href={`/dashboard/${hero.id}`} className="btn btn-neutral">Editar</Link>
                                    ) : (
                                        <button className="btn btn-neutral" disabled>Editar</button>
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            </div>
        </section>
    );
}

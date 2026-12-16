"use client";

// Ficha 6 - Formulário de adição/edição de super-herói (o mesmo componente para os dois modos)
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import "./dashboard.css";
import "./form.css";
import Loader from "./loader";
import { useHeroes } from "../context/HeroesContext";
import type { Hero } from "@/shared/Hero";

// 6a. Objeto com os campos vazios
const heroiVazio: Hero = { id: 0, name: "", image: "", superpower: "" };

// Ficha 7: só mostra o formulário depois de os heróis chegarem do servidor
// (o state do formulário é inicializado com o herói, por isso a lista tem de estar carregada)
export default function HeroForm() {
    const { loading, isOwner } = useHeroes();
    const router = useRouter();
    // 11a. Ler o id do URL: /dashboard/new (adicionar) ou /dashboard/3 (editar)
    const { id } = useParams<{ id: string }>();

    if (loading) {
        return (
            <section className="hero-form" style={{ position: "relative", minHeight: 300 }}>
                <Loader />
            </section>
        );
    }

    // B.16 - Não permitir alterar os dados de outro utilizador
    if (!isOwner) {
        return (
            <section className="hero-form">
                <h2>Só pode editar os seus próprios heróis</h2>
                <div className="form-acoes">
                    <button type="button" className="btn btn-neutral" onClick={() => router.push("/dashboard")}>Voltar</button>
                </div>
            </section>
        );
    }

    return <FormularioHeroi key={id} id={id} />;
}

function FormularioHeroi({ id }: { id: string }) {
    const { heroes, gravarHeroi } = useHeroes();
    const router = useRouter();
    const modoEdicao = id !== "new";

    // 11b. Inicializar o state com o herói encontrado, ou com os campos vazios
    const [hero, setHero] = useState<Hero>(() => {
        const encontrado = modoEdicao ? heroes.find((h) => h.id === Number(id)) : undefined;
        return encontrado ?? heroiVazio;
    });

    // 7d. Atualiza o campo do state com o mesmo nome do input que chamou a função
    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setHero((prev) => ({ ...prev, [name]: value }));
    }

    // 8 e 9. Gravar através do Context e voltar ao dashboard
    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        gravarHeroi(hero);
        router.push("/dashboard");
    }

    // 10. Botão Voltar
    function voltar() {
        router.push("/dashboard");
    }

    // id no URL que não existe na lista (ex.: /dashboard/999)
    if (modoEdicao && hero.id === 0) {
        return (
            <section className="hero-form">
                <h2>Herói não encontrado</h2>
                <div className="form-acoes">
                    <button type="button" className="btn btn-neutral" onClick={voltar}>Voltar</button>
                </div>
            </section>
        );
    }

    return (
        <section className="hero-form">
            {/* 7a e 11c. Título de acordo com o modo */}
            <h2>{modoEdicao ? "Editar Super-Herói" : "Adicionar Super-Herói"}</h2>

            {/* 7b e 7c. Formulário com os campos e a propriedade value */}
            <form onSubmit={handleSubmit}>
                <label>
                    Nome
                    <input type="text" name="name" value={hero.name} onChange={handleChange} required />
                </label>
                <label>
                    Imagem (URL)
                    <input type="text" name="image" value={hero.image} onChange={handleChange} placeholder="https://..." required />
                </label>
                <label>
                    Superpoder
                    <input type="text" name="superpower" value={hero.superpower} onChange={handleChange} />
                </label>

                {hero.image && (
                    // eslint-disable-next-line @next/next/no-img-element -- pré-visualização de URL externo
                    <img className="form-preview" src={hero.image} alt={hero.name || "Pré-visualização"} />
                )}

                <div className="form-acoes">
                    <button type="submit" className="btn">Gravar</button>
                    <button type="button" className="btn btn-neutral" onClick={voltar}>Voltar</button>
                </div>
            </form>
        </section>
    );
}

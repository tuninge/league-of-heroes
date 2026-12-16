"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Hero } from "@/shared/Hero";
import {
    PUBLIC_ID,
    getHeroes,
    getTopHeroes,
    getUsers,
    updateHeroes,
    updateTopHeroes,
    type User,
} from "@/services/api";

type HeroesContextValue = {
    heroes: Hero[];
    favorites: number[];
    loading: boolean; // a carregar os heróis do utilizador selecionado
    erro: string | null;
    users: User[] | null; // null = ainda a carregar
    selectedUser: string;
    setSelectedUser: (id: string) => void;
    isOwner: boolean; // o utilizador selecionado sou eu?
    apagarHeroi: (id: number) => void;
    toggleFavorito: (id: number) => void;
    gravarHeroi: (hero: Hero) => void;
};

const HeroesContext = createContext<HeroesContextValue | null>(null);

function mensagemErro(e: unknown) {
    return e instanceof Error ? e.message : String(e);
}

export function HeroesProvider({ children }: { children: ReactNode }) {
    // Ficha 7: os dados vêm do servidor (o heroes.js foi removido)
    const [heroes, setHeroes] = useState<Hero[]>([]);
    const [favorites, setFavorites] = useState<number[]>([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    // B. Utilizadores e utilizador selecionado (por defeito, eu)
    const [users, setUsers] = useState<User[] | null>(null);
    const [selectedUser, setSelectedUserState] = useState<string>(PUBLIC_ID);
    const isOwner = selectedUser === PUBLIC_ID;

    // B.13 - Lista de utilizadores, pedida uma vez ao abrir a aplicação
    useEffect(() => {
        getUsers()
            .then((res) => setUsers(res))
            .catch((e) => {
                setUsers([]);
                setErro(`Erro ao carregar os utilizadores: ${mensagemErro(e)}`);
            });
    }, []);

    // A.9 e A.10 - Heróis e top-3 do utilizador selecionado (pedidos sempre que ele muda)
    useEffect(() => {
        let cancelado = false; // ignora respostas de um utilizador que já não está selecionado
        Promise.all([getHeroes(selectedUser), getTopHeroes(selectedUser)])
            .then(([listaHerois, top]) => {
                if (cancelado) return;
                setHeroes(listaHerois);
                setFavorites(top);
            })
            .catch((e) => {
                if (cancelado) return;
                setHeroes([]);
                setFavorites([]);
                setErro(`Erro ao carregar os heróis: ${mensagemErro(e)}`);
            })
            .finally(() => {
                if (!cancelado) setLoading(false);
            });
        return () => {
            cancelado = true;
        };
    }, [selectedUser]);

    // B.14 - Alterar o utilizador selecionado
    function setSelectedUser(id: string) {
        if (id === selectedUser) return;
        setErro(null);
        setLoading(true);
        setSelectedUserState(id);
    }

    // Grava no servidor; se falhar, mostra o erro
    function enviar(pedido: Promise<void>) {
        pedido.catch((e) => setErro(`Erro ao gravar no servidor: ${mensagemErro(e)}`));
    }

    // A.7 - Eliminar: o herói sai da lista e do top, e ambos são gravados no servidor.
    // Enviamos as listas já calculadas: o state só muda depois de a função terminar.
    function apagarHeroi(id: number) {
        if (!isOwner) return; // B.16 - nunca alterar os dados de outro utilizador
        const novaLista = heroes.filter((h) => h.id !== id);
        const novoTop = favorites.filter((f) => f !== id);
        setHeroes(novaLista);
        setFavorites(novoTop);
        enviar(updateHeroes(novaLista));
        if (novoTop.length !== favorites.length) enviar(updateTopHeroes(novoTop));
    }

    // A.8 - Marcar / remover favorito e gravar o top no servidor
    function toggleFavorito(id: number) {
        if (!isOwner) return;
        const novoTop = favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id];
        setFavorites(novoTop);
        enviar(updateTopHeroes(novoTop));
    }

    // A.7 - Submit do formulário: id 0 = herói novo, outro id = edição. Grava no servidor.
    function gravarHeroi(hero: Hero) {
        if (!isOwner) return;
        let novaLista: Hero[];
        if (hero.id !== 0) {
            novaLista = heroes.map((h) => (h.id === hero.id ? hero : h));
        } else {
            const novoId = heroes.reduce((max, h) => Math.max(max, h.id), 0) + 1;
            novaLista = [...heroes, { ...hero, id: novoId }];
        }
        setHeroes(novaLista);
        enviar(updateHeroes(novaLista));
    }

    return (
        <HeroesContext.Provider
            value={{
                heroes,
                favorites,
                loading,
                erro,
                users,
                selectedUser,
                setSelectedUser,
                isOwner,
                apagarHeroi,
                toggleFavorito,
                gravarHeroi,
            }}
        >
            {children}
        </HeroesContext.Provider>
    );
}

export function useHeroes() {
    const context = useContext(HeroesContext);
    if (!context) {
        throw new Error("useHeroes tem de ser usado dentro de HeroesProvider");
    }
    return context;
}

import "./content.css";
import HeroInfo from "./HeroInfo";
import Loader from "./loader";
import { useHeroes } from "../context/HeroesContext";

export default function Content() {
    const { heroes, favorites, loading, erro, users, selectedUser, setSelectedUser } = useHeroes();

    return (
    <div className="content-area">
        {/* Loader enquanto os pedidos ao servidor não terminam */}
        {(loading || users === null) && <Loader />}

        {/* B.12 e B.13 - Select de utilizadores (só aparece quando o GET /users terminar) */}
        {users !== null && users.length > 0 && (
            <div className="user-select">
                <label htmlFor="utilizador">Utilizador Selecionado</label>
                {/* B.14 - alterar o utilizador selecionado */}
                <select id="utilizador" value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}>
                    {/* Garante que o meu PUBLIC_ID existe como opção, mesmo que a API não o devolva */}
                    {!users.some((u) => u.publicId === selectedUser) && <option value={selectedUser}>{selectedUser}</option>}
                    {users.map((u) => (
                        <option key={u.publicId} value={u.publicId}>{u.numero}</option>
                    ))}
                </select>
            </div>
        )}

        {erro && <p className="erro-api" role="alert">{erro}</p>}

        {/* A.9 - Top-3 vindo do servidor */}
        <div className="boxes" aria-label="Tipos de heróis">
            {heroes
                .filter((Hero) => favorites.includes(Hero.id))
                .map((Hero) => (
                    <HeroInfo
                        key={Hero.id}
                        nome={Hero.name}
                        imagem={Hero.image}
                        descricao={Hero.superpower}
                    />
                ))}
        </div>
    </div>
    );
}

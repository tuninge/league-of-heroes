import "./loader.css";

// Ficha 7: o loader aparece enquanto os pedidos ao servidor não terminam
// (quem o usa decide quando o mostrar, em vez do temporizador de 3 segundos).
// Ocupa o primeiro antepassado com position: relative.
export default function Loader() {
    return (
        <div className="loader">
            {/* eslint-disable-next-line @next/next/no-img-element -- gif animado */}
            <img src="/loading-thinking.gif" alt="A carregar" />
            <p>Loading</p>
        </div>
    );
}

import "./header.css";
import Link from "next/link";

type HeaderProps = {
    my_name: string;
    project_name: string;
};

export default function Header(props: HeaderProps) {
    return (
        <header className="header">
            <div className="header-text">
                <h1>{props.project_name}</h1>
                <h3>Desenvolvido por {props.my_name}</h3>
            </div>
            <nav className="header-nav" aria-label="Navegação principal">
                <Link href="/" className="nav-link">Home</Link>
                <Link href="/dashboard" className="nav-link">Dashboard</Link>
            </nav>
        </header>
    );
}

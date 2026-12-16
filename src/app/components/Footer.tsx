import "./footer.css";

type FooterProps = {
    my_name: string;
    project_name: string;
};

export default function Footer(props: FooterProps) {
    return (
        <footer className="footer">
            <h3>{props.project_name} - Copyright © 2026 by {props.my_name}</h3>
        </footer>
    );
}

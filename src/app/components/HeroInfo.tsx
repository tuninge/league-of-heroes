// B.5 - Componente de função HeroInfo (componente de apresentação / stateless)

type HeroInfoProps = {
    nome: string;
    imagem: string;
    descricao?: string; // opcional
};

export default function HeroInfo(props: HeroInfoProps) {
    // B.8 - mostrar o nome e a imagem recebidos no props
    return (
        <div className="box">
            <div>{props.nome}</div>
            {/* eslint-disable-next-line @next/next/no-img-element -- imagens externas de vários sites */}
            <img src={props.imagem} alt={props.nome} />
            {props.descricao && <div>{props.descricao}</div>}
        </div>
    );
}

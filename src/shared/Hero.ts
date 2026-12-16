// Tipo de um super-herói (partilhado pelo Context e pelo formulário)
export type Hero = {
    id: number; // 0 = herói novo (ainda não gravado)
    name: string;
    image: string;
    superpower: string;
};

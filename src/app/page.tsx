"use client"; // necessário porque o Content usa hooks (useState)

import Content from "./components/Content";

export default function Home() {
    // Header e Footer são renderizados pelas slots @header e @footer no layout.tsx
    return <Content />;
}
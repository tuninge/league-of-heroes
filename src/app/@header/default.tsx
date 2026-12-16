import Header from "../components/Header";
import { projectInfo } from "@/shared/projectInfo";

// Slot @header: renderizado pelo layout.tsx
export default function HeaderSlot() {
    return (
        <Header my_name={projectInfo.my_name} project_name={projectInfo.project_name} />
    );
}

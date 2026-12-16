import Footer from "../components/Footer";
import { projectInfo } from "@/shared/projectInfo";

// Slot @footer: renderizado pelo layout.tsx
export default function FooterSlot() {
    return (
        <Footer my_name={projectInfo.my_name} project_name={projectInfo.project_name} />
    );
}

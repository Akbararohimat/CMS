import TechNovaRenderer from "./TechNovaRenderer";
import masterConfig from "../../../../backend/database/seeders/data/technova-template-master.json";

export default function TechNovaPreviewPage() {
  return <TechNovaRenderer config={masterConfig} />;
}

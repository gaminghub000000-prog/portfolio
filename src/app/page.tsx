import { EditorPortfolio } from "@/components/EditorPortfolio";
import { clips } from "@/data/portfolio";

export default function Home() {
  return <EditorPortfolio initialClips={clips} />;
}

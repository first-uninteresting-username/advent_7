import { render } from "preact";
import { Sidebar, type SidebarAction } from "./components/Sidebar.tsx";
import { Background } from "./components/Background.tsx";
import { CanvasItem } from "./components/CanvasItem.tsx";
import { DraftView } from "./components/DraftView.tsx";
import { startTextDraft } from "./draft.ts";

const sidebarActions: SidebarAction[] = [
  { label: "Text", shortcut: "T", run: startTextDraft },
  { label: "Image", shortcut: "I", run: () => console.log("add image") },
];

function App() {
  return (
    <>
      <Background>
        <CanvasItem x={0} y={0}>
          hello
        </CanvasItem>
        <DraftView />
      </Background>
      <Sidebar actions={sidebarActions} />
    </>
  );
}

const root = document.getElementById("app");
if (!root) throw new Error();
render(<App />, root);

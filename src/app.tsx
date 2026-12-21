import { render } from "preact";
import { Sidebar, type SidebarAction } from "./components/Sidebar.tsx";
import { Background } from "./components/Background.tsx";

const sidebarActions: SidebarAction[] = [
  { label: "Text", shortcut: "T", run: () => console.log("add text") },
  { label: "Image", shortcut: "I", run: () => console.log("add image") },
];

function App() {
  return (
    <>
      <Background />
      <Sidebar actions={sidebarActions} />
    </>
  );
}

const root = document.getElementById("app");
if (!root) throw new Error();
render(<App />, root);

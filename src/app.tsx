import { render } from "preact";
import { Sidebar, type SidebarAction } from "./components/Sidebar.tsx";
import { Background } from "./components/Background.tsx";
import { DraftView } from "./components/DraftView.tsx";
import { startImageDraft, startTextDraft } from "./draft.ts";
import { ItemView } from "./components/ItemView.tsx";
import { items, loadItems } from "./items.ts";
import { loadUser } from "./user.ts";

const sidebarActions: SidebarAction[] = [
  { label: "Text", shortcut: "T", run: startTextDraft },
  { label: "Image", shortcut: "I", run: startImageDraft },
];

function App() {
  return (
    <>
      <Background>
        {items.value.map((item) => (
          <ItemView key={item.path} item={item} />
        ))}
        <DraftView />
      </Background>
      <Sidebar actions={sidebarActions} />
    </>
  );
}

const root = document.getElementById("app");
if (!root) throw new Error();
render(<App />, root);
loadItems();
loadUser();

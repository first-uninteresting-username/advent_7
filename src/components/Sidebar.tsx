import { useEffect } from "preact/hooks";
import { SidebarButton } from "./SidebarButton.tsx";
import { user } from "../user.ts";

export type SidebarAction = {
  label: string;
  shortcut?: string;
  run: () => void;
};

export function Sidebar({ actions }: { actions: SidebarAction[] }) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target instanceof HTMLInputElement) return;
      if (event.target instanceof HTMLTextAreaElement) return;

      const key = event.key.toLowerCase();
      const action = actions.find((a) => a.shortcut?.toLowerCase() === key);
      action?.run();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [actions]);

  return (
    <aside class="fixed inset-y-0 left-0 w-80 bg-blue-300 items-center flex flex-col">
      <h2 class="text-center text-4xl font-black p-4">Add an item</h2>
      <div class="flex flex-col w-3/4 items-center">
        {actions.map((action) => (
          <SidebarButton
            key={action.label}
            label={action.label}
            shortcut={action.shortcut}
            onClick={action.run}
          />
        ))}
      </div>
      <div class="text-lg p-4">
        {user.value ? (
          <>
            {user.value.nickname ?? user.value.name ?? user.value.sub}{" "}
            <a class="underline" href="/auth/logout">
              Log out
            </a>
          </>
        ) : (
          <a class="underline" href="/auth/login">
            Log in with Hack Club
          </a>
        )}
      </div>
      <ul class="text-lg p-4">
        <li>Enter or left click: place</li>
        <li>Esc: cancel</li>
      </ul>
    </aside>
  );
}

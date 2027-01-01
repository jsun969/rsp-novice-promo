import { Match, Switch } from "solid-js";
import { Checklist } from "./components/Checklist";
import { Header } from "./components/Header";
import { Interview } from "./components/Interview";
import { UndoToast } from "./components/UndoToast";
import { state } from "./state/interview";

export function App() {
  return (
    <>
      <Header />
      <main class="page">
        <Switch>
          <Match when={state.tab === "checklist"}>
            <Checklist />
          </Match>
          <Match when={state.tab === "interview"}>
            <Interview />
          </Match>
        </Switch>
      </main>
      <UndoToast />
    </>
  );
}

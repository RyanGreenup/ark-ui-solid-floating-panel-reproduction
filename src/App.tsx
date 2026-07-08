import type { Component } from "solid-js";
import { Portal } from "solid-js/web";
import { FloatingPanel } from "@ark-ui/solid/floating-panel";

const Panel: Component<{ label: string; lazyMount?: boolean }> = (props) => (
  <FloatingPanel.Root lazyMount={props.lazyMount}>
    <FloatingPanel.Trigger class="rounded-md bg-green-700 px-4 py-2 font-medium text-white hover:bg-green-600">
      Open {props.label}
    </FloatingPanel.Trigger>
    <Portal>
      <FloatingPanel.Positioner data-testid={`positioner-${props.label}`}>
        <FloatingPanel.Content
          data-testid={`content-${props.label}`}
          class="w-72 rounded-lg border border-slate-300 bg-white p-4 shadow-2xl"
        >
          <FloatingPanel.Header class="mb-2 flex items-center justify-between">
            <FloatingPanel.Title class="font-semibold">{props.label} panel</FloatingPanel.Title>
            <FloatingPanel.CloseTrigger class="text-sm text-slate-500">
              Close
            </FloatingPanel.CloseTrigger>
          </FloatingPanel.Header>
          <FloatingPanel.Body>Panel body content</FloatingPanel.Body>
        </FloatingPanel.Content>
      </FloatingPanel.Positioner>
    </Portal>
  </FloatingPanel.Root>
);

const App: Component = () => (
  <main class="min-h-screen bg-slate-100 px-6 py-16 flex flex-col items-center">
    <div class="prose">
      <h1>Ark UI FloatingPanel lazyMount bug</h1>
      <p>
        The <em>eager</em> variant opens correctly, however, the <code>lazyMount</code> does not.
        The trigger becomes <code>data-state="open"</code> but the content doesn't mount.
      </p>
    </div>
    <div class="flex items-start justify-center gap-6 mt-8">
      <Panel label="eager" />
      <Panel label="lazyMount" lazyMount />
    </div>
  </main>
);

export default App;

import { useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/800.css";
import "@fontsource/inter/900.css";
import { ConditionTrackingCard } from "./ConditionTrackingCard";
import "./condition-card.css";

function CardPreview() {
  const [message, setMessage] = useState("");
  return (
    <main className="min-h-screen bg-background px-ds-md py-ds-xl font-body text-foreground sm:px-ds-lg lg:p-ds-2xl">
      <div className="mx-auto w-full max-w-[1680px]">
        <h1 className="sr-only">Condition tracking card preview</h1>
        <ConditionTrackingCard onPreview={() => setMessage("Preview only: connect the onPreview callback to your own symptom-tracking page or modal.")} />
        <p role="status" className="type-body text-muted-foreground">{message}</p>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<CardPreview />);

import { useState } from "react";
import { ProductTourGallery } from "./ProductTourGallery";
import { ProductPreview } from "./ProductPreview";

// Keep the same slide selected when the visitor returns from the dialog.
export function TourSlot() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <ProductTourGallery active={active} setActive={setActive} onExpand={() => setExpanded(true)} />
      {expanded && <ProductPreview active={active} setActive={setActive} onClose={() => setExpanded(false)} />}
    </>
  );
}

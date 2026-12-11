import { useState } from "react";
import { ProductTourGallery } from "./ProductTourGallery";
import { ProductPreview } from "./ProductPreview";

// Landing-page slideshow plus its expanded-view dialog.
export function TourSlot() {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <>
      <ProductTourGallery onExpand={setExpanded} />
      {expanded !== null && <ProductPreview initialSlide={expanded} onClose={() => setExpanded(null)} />}
    </>
  );
}

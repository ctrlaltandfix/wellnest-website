import { useLayoutEffect, useRef } from "react";
import { ProductTourGallery } from "./ProductTourGallery";

type Props = { onClose: () => void; active: number; setActive: (index: number) => void };

export function ProductPreview({ onClose, active, setActive }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog ref={dialogRef} className="tour-dialog" aria-label="WellNest product tour"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <ProductTourGallery active={active} setActive={setActive} onClose={onClose}/>
    </dialog>
  );
}

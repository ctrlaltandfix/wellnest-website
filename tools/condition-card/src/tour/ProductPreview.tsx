import { useEffect, useRef } from "react";
import { ProductTourGallery } from "./ProductTourGallery";

type Props = { onClose: () => void; initialSlide?: number };

export function ProductPreview({ onClose, initialSlide = 0 }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label="WellNest product tour"
      onClose={onClose}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className="fixed inset-0 m-auto max-h-[94dvh] w-[96%] max-w-[1600px] overflow-y-auto rounded-xl border-0 bg-card p-0 font-body text-foreground shadow-2xl backdrop:bg-secondary/75 backdrop:backdrop-blur-md"
    >
      <ProductTourGallery initialSlide={initialSlide} onClose={onClose} />
    </dialog>
  );
}

import { useCallback, useRef } from "react";

interface DragOptions {
  onDragStart?: () => void;
  onDragMove: (x: number, y: number) => void;
}

/**
 * Returns a mousedown handler that initiates window dragging.
 * Tracks delta from initial mousedown position against initial window position.
 */
export function useDrag(initialX: number, initialY: number, options: DragOptions) {
  const dragging = useRef(false);
  const origin = useRef({ mx: 0, my: 0, wx: 0, wy: 0 });

  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      options.onDragStart?.();
      dragging.current = true;
      origin.current = { mx: e.clientX, my: e.clientY, wx: initialX, wy: initialY };

      const handleMove = (ev: MouseEvent) => {
        if (!dragging.current) return;
        options.onDragMove(
          origin.current.wx + ev.clientX - origin.current.mx,
          origin.current.wy + ev.clientY - origin.current.my
        );
      };

      const handleUp = () => {
        dragging.current = false;
        window.removeEventListener("mousemove", handleMove);
        window.removeEventListener("mouseup", handleUp);
      };

      window.addEventListener("mousemove", handleMove);
      window.addEventListener("mouseup", handleUp);
    },
    [initialX, initialY, options]
  );

  return { onMouseDown };
}

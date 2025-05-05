import { useRef, useState } from "react"
import { createPortal } from "react-dom";

interface ToolTipProps {
  text: string;
  children: React.ReactNode;
}

export default function ToolTip({ text, children }: ToolTipProps) {
  const tooltip = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  function moveTooltip(e: React.MouseEvent) {
    const { clientX, clientY } = e;
    if (tooltip.current) {
      const leftJustify = clientX - tooltip.current.clientWidth
      setMouseX(leftJustify - 10); // offsets for custom positioning relative to mouse
      setMouseY(clientY + 12); // offsets for custom positioning relative to mouse
    }
  }

  return (
    <>
      <div onMouseEnter={() => setIsVisible(true)} onMouseLeave={() => setIsVisible(false)} onMouseMove={moveTooltip} className="tooltip-wrapper">{children}</div>
      {isVisible && (
        createPortal(
          <div ref={tooltip} style={{ top: `${mouseY}px`, left: `${mouseX}px` }} className="absolute text-right rounded bg-[#1a1a1a] text-white p-2 py-1 text-sm z-10 border border-white">
            {text}
          </div>,
          document.body
        )
      )}
    </>
  )
}
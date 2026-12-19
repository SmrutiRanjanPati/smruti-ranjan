import { useLayoutEffect, useRef, useState } from "react";

// One pointer controller for mouse, trackpad presses and touch. Native vertical
// scrolling stays available through touch-action: pan-y; keyboard links stay native.
export default function useDraggableTabs({
  rail,
  pill,
  activeKey,
  routeKey,
  tabs,
  onSelect,
}) {
  const [dragging, setDragging] = useState(false),
    [preview, setPreview] = useState(null);
  const select = useRef(onSelect);
  useLayoutEffect(() => {
    select.current = onSelect;
  });
  useLayoutEffect(() => {
    const element = rail.current,
      lens = pill.current;
    if (!element || !lens) return;
    let gesture = null,
      frame = 0,
      suppressUntil = 0,
      disposed = false;
    function slots() {
      return [...element.querySelectorAll(".tab-item")].map((el, i) => ({
        key: tabs[i].key,
        href: tabs[i].href,
        el,
        x: el.offsetLeft,
        y: el.offsetTop,
        w: el.offsetWidth,
        h: el.offsetHeight,
      }));
    }
    function paint(x, slot) {
      Object.assign(lens.style, {
        width: slot.w + "px",
        height: slot.h + "px",
        translate: "none",
        transform: `translate3d(${x}px,${slot.y}px,0)`,
        opacity: "1",
      });
    }
    function settle() {
      cancelAnimationFrame(frame);
      const slot = slots().find((s) => s.key === activeKey);
      if (slot) paint(slot.x, slot);
      else lens.style.opacity = "0";
    }
    function nearest(center, items) {
      return items.reduce((a, b) =>
        Math.abs(b.x + b.w / 2 - center) < Math.abs(a.x + a.w / 2 - center)
          ? b
          : a,
      );
    }
    function destination(clientX, g) {
      const first = g.items[0],
        last = g.items.at(-1);
      const center = Math.max(
        first.x + first.w / 2,
        Math.min(last.x + last.w / 2, (clientX - g.bounds.left) / g.scale),
      );
      return { center, slot: nearest(center, g.items) };
    }
    function release(id) {
      if (element.hasPointerCapture(id)) element.releasePointerCapture(id);
    }
    function reset() {
      const previous = gesture;
      gesture = null;
      cancelAnimationFrame(frame);
      setDragging(false);
      setPreview(null);
      settle();
      if (previous) release(previous.id);
    }
    function down(event) {
      if (
        event.button !== 0 ||
        event.isPrimary === false ||
        gesture ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.shiftKey
      )
        return;
      const items = slots();
      if (!items.length) return;
      const bounds = element.getBoundingClientRect(),
        scale = bounds.width / element.offsetWidth || 1;
      const target = event.target.closest?.(".tab-item");
      const start =
        items.find((s) => s.el === target) ||
        nearest((event.clientX - bounds.left) / scale, items);
      suppressUntil = 0;
      gesture = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        bounds,
        scale,
        items,
        start,
        axis: null,
      };
      // Capture on press, rather than after the first move: quick drags can leave
      // the rail before a move is delivered to it (especially in device emulation).
      element.setPointerCapture(event.pointerId);
    }
    function move(event) {
      const g = gesture;
      if (!g || g.id !== event.pointerId) return;
      const dx = event.clientX - g.x,
        dy = event.clientY - g.y;
      if (!g.axis) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
        g.axis = Math.abs(dy) > Math.abs(dx) ? "vertical" : "horizontal";
        if (g.axis === "horizontal") setDragging(true);
      }
      if (g.axis !== "horizontal") return;
      if (event.cancelable) event.preventDefault();
      const { center, slot } = destination(event.clientX, g);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        paint(center - slot.w / 2, slot);
        setPreview(slot.key);
      });
    }
    function end(event, cancelled = false) {
      const g = gesture;
      if (!g || g.id !== event.pointerId) return;
      const target =
        g.axis === "horizontal" ? destination(event.clientX, g).slot : g.start;
      // Pointer capture retargets the synthesized click to the rail. Handle taps
      // here as well and suppress that single pointer click, avoiding double navigation.
      suppressUntil = performance.now() + 400;
      const navigate =
        !cancelled && g.axis !== "vertical" && target.key !== activeKey;
      reset();
      if (navigate) select.current(target);
    }
    function click(event) {
      if (
        performance.now() < suppressUntil &&
        (event.detail !== 0 || event.pointerType)
      ) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }
    const up = (e) => end(e),
      cancel = (e) => end(e, true),
      nativeDrag = (e) => e.preventDefault();
    const blur = () => {
      if (gesture) {
        suppressUntil = performance.now() + 400;
        reset();
      }
    };
    element.addEventListener("pointerdown", down);
    element.addEventListener("pointermove", move, { passive: false });
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", cancel);
    element.addEventListener("lostpointercapture", cancel);
    element.addEventListener("click", click, true);
    element.addEventListener("dragstart", nativeDrag);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("blur", blur);
    let previousWidth = element.offsetWidth,
      previousHeight = element.offsetHeight;
    const observer = new ResizeObserver(() => {
      const changed =
        element.offsetWidth !== previousWidth ||
        element.offsetHeight !== previousHeight;
      previousWidth = element.offsetWidth;
      previousHeight = element.offsetHeight;
      if (changed && gesture) reset();
      else if (!gesture) settle();
    });
    observer.observe(element);
    setDragging(false);
    setPreview(null);
    settle();
    document.fonts?.ready.then(() => {
      if (!disposed && !gesture) settle();
    });
    return () => {
      disposed = true;
      const previous = gesture;
      gesture = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      if (previous) release(previous.id);
      element.removeEventListener("pointerdown", down);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", cancel);
      element.removeEventListener("lostpointercapture", cancel);
      element.removeEventListener("click", click, true);
      element.removeEventListener("dragstart", nativeDrag);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("blur", blur);
    };
  }, [rail, pill, activeKey, routeKey]);
  return { dragging, preview };
}

/**
 * On mobile viewports (< 768px), scroll a focused search input just below
 * the sticky navbar so filtered results remain visible above the on-screen keyboard.
 * @param {import("react").FocusEvent<HTMLElement>} event
 */
export function scrollFocusedInputIntoView(event) {
  if (typeof window === "undefined" || window.innerWidth >= 768) return;
  const target = event?.currentTarget;
  if (!(target instanceof HTMLElement)) return;

  const align = () => {
    if (!target.isConnected) return;
    const header = document.querySelector("header");
    const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 64;
    const desiredTop = headerBottom + 12;
    const rect = target.getBoundingClientRect();
    if (rect.top > desiredTop + 8) {
      window.scrollTo(0, Math.max(0, window.scrollY + rect.top - desiredTop));
    }
  };

  window.requestAnimationFrame(align);
  window.setTimeout(align, 220);
}

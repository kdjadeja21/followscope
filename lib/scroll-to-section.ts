/**
 * Smooth-scroll to a section by id without using hash URLs (avoids history / back-button issues).
 */
export function scrollToSection(id: string) {
  if (typeof document === "undefined") return;
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

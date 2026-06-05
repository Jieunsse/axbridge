export function scrollToInquiry() {
  const el = document.getElementById("inquiry");
  if (el) window.scrollTo({ top: el.offsetTop - 40, behavior: "smooth" });
}

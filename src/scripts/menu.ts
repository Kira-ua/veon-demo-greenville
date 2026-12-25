// Full-screen menu on a native <dialog>: focus stays inside, Escape closes, focus returns to the button.
const menu = document.querySelector<HTMLDialogElement>("#menu");
const opener = document.querySelector<HTMLButtonElement>(".header .menu-btn");
if (menu && opener) {
  opener.addEventListener("click", () => {
    menu.showModal();
    opener.setAttribute("aria-expanded", "true");
  });
  menu.addEventListener("close", () => {
    opener.setAttribute("aria-expanded", "false");
    if (opener.offsetParent) opener.focus({ preventScroll: true });
  });
  menu.addEventListener("click", (e) => {
    if ((e.target as Element).closest("a, [data-close]")) menu.close();
  });
  matchMedia("(min-width: 1200px)").addEventListener("change", (e) => { if (e.matches && menu.open) menu.close(); });
}
export {};

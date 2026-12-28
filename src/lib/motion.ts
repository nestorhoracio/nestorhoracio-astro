// Animaciones livianas, sin librerías. Todo es mejora progresiva: sin JS (o con
// "reducir movimiento") el contenido se ve completo. Los estilos se cambian por
// clases o CSSOM (element.style), que la CSP permite; nunca atributos style en el HTML.
export function initMotion() {
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Barra de lectura y sombra del header
  const bar = document.getElementById("nhProgress");
  const header = document.getElementById("nhHeader");
  const timelines = document.querySelectorAll<HTMLElement>("[data-timeline]");
  const wa = document.querySelector(".wa-float");
  let pending = false;
  const onScroll = () => {
    pending = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar?.style.setProperty("transform", `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`);
    header?.classList.toggle("is-scrolled", window.scrollY > 8);
    wa?.classList.toggle("is-hidden", window.scrollY < 300 && max > 600);
    timelines.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.25);
      el.style.setProperty("--avance", String(quieto ? 1 : Math.max(0, Math.min(1, p))));
    });
  };
  window.addEventListener("scroll", () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(onScroll);
  }, { passive: true });
  onScroll();

  // Luz que sigue al puntero sobre las tarjetas
  if (!quieto && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll<HTMLElement>("[data-spot]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        if (!el.classList.contains("relieve")) return;
        // Inclinación hacia el puntero; las tarjetas anchas se inclinan menos
        const grados = r.width > 600 ? 3 : 7;
        el.style.setProperty("--rx", `${((0.5 - (e.clientY - r.top) / r.height) * grados).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * grados).toFixed(2)}deg`);
      });
      el.addEventListener("pointerleave", () => {
        el.style.removeProperty("--rx");
        el.style.removeProperty("--ry");
      });
    });
  }

  // Aparición al hacer scroll: solo se oculta lo que todavía está fuera de la
  // pantalla, así no hay parpadeo ni se retrasa el primer pintado.
  if (!quieto && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.remove("is-waiting");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("is-waiting");
        io.observe(el);
      }
    });
  }
}

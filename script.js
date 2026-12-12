    const TOTAL = 4;
    let cur = 0;
    const panes = [...document.querySelectorAll(".pane")];
    const steps = [...document.querySelectorAll(".step")];
    const fill = document.getElementById("fill");
    const prev = document.getElementById("prev");
    const next = document.getElementById("next");

    function go(to, dir = 1) {
      if (to === cur || to < 0 || to >= TOTAL) return;
      if (to > cur && !validate(cur)) return;
      cur = to;
      panes.forEach((p, i) => {
        p.classList.toggle("show", i === cur);
        p.classList.toggle("back", dir < 0);
      });
      steps.forEach((s, i) => {
        s.classList.toggle("done", i < cur);
        s.classList.toggle("active", i === cur);
      });
      fill.style.width = (cur / (TOTAL - 1)) * 80 + "%";
      prev.disabled = cur === 0 || cur === TOTAL - 1;
      next.textContent = cur === TOTAL - 2 ? "Finish" : cur === TOTAL - 1 ? "Done" : "Next";
      next.disabled = cur === TOTAL - 1;
      if (cur === 2) {
        const plan = document.querySelector("input[name=plan]:checked").value;
        document.getElementById("review").textContent = `${document.getElementById("name").value} · ${plan} plan`;
      }
    }

    function validate(step) {
      if (step === 0) {
        const n = document.getElementById("name");
        if (!n.value.trim()) { n.focus(); n.style.borderColor = "#f43f5e"; setTimeout(() => n.style.borderColor = "", 1200); return false; }
      }
      return true;
    }

    next.addEventListener("click", () => go(cur + 1, 1));
    prev.addEventListener("click", () => go(cur - 1, -1));
    steps.forEach(s => s.addEventListener("click", () => {
      const to = +s.dataset.s;
      if (to < cur) go(to, -1);
    }));
    go(0);
  

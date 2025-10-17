const btn = document.getElementById("actionBtn");
const label = btn.querySelector(".label");

btn.addEventListener("click", () => {
  // if already loading, ignore clicks
  if (btn.classList.contains("loading")) return;

  // set accessible busy state
  btn.setAttribute("aria-busy", "true");
  btn.classList.remove("success");
  btn.classList.add("loading");

  // show spinner: add the spin class to svg for rotation
  const spinner = btn.querySelector(".spinner");
  spinner.classList.add("spin");
  const checker = document.getElementById("confirmBtn");
  // simulate async action then show success
  setTimeout(() => {
    spinner.classList.remove("spin");
    btn.classList.remove("loading");
    btn.classList.add("success");
    btn.setAttribute("aria-busy", "false");
    console.log(checker);
    checker.classList.remove("unclicked");

    // optionally reset back after a short delay so you can re-run
    setTimeout(() => {
      btn.classList.remove("success");
      // reset check animation (so it can play again next time)
      const checkPath = btn.querySelector(".check path");
      checkPath.style.transition = "none";
      checkPath.style.strokeDashoffset = checkPath.getTotalLength();
      // force reflow
      void checkPath.offsetWidth;
      checkPath.style.transition = "";
      checker.classList.add("unclicked");
    }, 1500);
  }, 1400);
});

// init check path dashoffset to full length
window.addEventListener("load", () => {
  const checkPath = btn.querySelector(".check path");
  const len = checkPath.getTotalLength();
  checkPath.style.strokeDasharray = len;
  checkPath.style.strokeDashoffset = len;
});

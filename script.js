// the service tabs
const tabs = document.querySelectorAll(".tabs button");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((other) => other.setAttribute("aria-pressed", String(other === tab)));
    document.querySelectorAll(".panel").forEach((panel) => {
      panel.hidden = panel.id !== tab.dataset.panel;
    });
  });
});

// coopy address, with a message at the top of the screen
const address = "2055 Hospital Dr, Suite 300, Batavia, OH 45103";
const toast = document.getElementById("toast");
let timer;
//setting timer for 4 sec then removing
function showToast(message) {
  clearTimeout(timer);
  toast.textContent = message;
  toast.classList.add("show");
  timer = setTimeout(() => toast.classList.remove("show"), 4000);
}

// backup for browsers that block the newer clipboard method also for mobile
function oldCopy(text) {
  const box = document.createElement("textarea");
  box.value = text;
  document.body.appendChild(box);
  box.select();
  const worked = document.execCommand("copy");
  box.remove();
  return worked;
}
//this is the copied clipdboard also refering to lines 13-21
document.getElementById("copy").addEventListener("click", async () => {
  let copied = false;
  try {
    await navigator.clipboard.writeText(address);
    copied = true;
  } catch {
    copied = oldCopy(address);
  }
  showToast(copied ? "Copied to clipboard" : "Couldn't copy. Please select the address by hand.");
});

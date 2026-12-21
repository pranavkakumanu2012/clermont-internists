// Service tabs
const tabs = document.querySelectorAll(".tabs button");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((other) => other.setAttribute("aria-pressed", String(other === tab)));
    document.querySelectorAll(".panel").forEach((panel) => {
      panel.hidden = panel.id !== tab.dataset.panel;
    });
  });
});

// Copy address
const copyButton = document.getElementById("copy");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("2055 Hospital Dr, Suite 300, Batavia, OH 45103");
    copyButton.textContent = "Address copied";
  } catch {
    copyButton.textContent = "Select the address above to copy";
  }
});

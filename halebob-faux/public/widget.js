// PLACEHOLDER Ask Ella widget — replace with your real widget.js.
// Demonstrates the mount pattern the real widget needs: because the PDP
// renders client-side, we wait for #ask-ella-anchor via MutationObserver.
(function () {
  function mount(anchor) {
    if (anchor.dataset.mounted) return;
    anchor.dataset.mounted = "1";

    const btn = document.createElement("button");
    btn.textContent = "Not sure of your size? Ask Ella →";
    Object.assign(btn.style, {
      width: "100%",
      height: "48px",
      margin: "8px 0",
      background: "#CCE4ED",
      border: "none",
      color: "#1a1a1a",
      fontSize: "14px",
      letterSpacing: "0.04em",
      cursor: "pointer",
    });

    const pdp = document.querySelector(".pdp");
    btn.onclick = function () {
      const sku = pdp ? pdp.getAttribute("data-product-sku") : "unknown";
      alert("Ask Ella clicked. SKU: " + sku + "\n(Wire this to your API.)");
    };

    anchor.appendChild(btn);
  }

  function scan() {
    const anchor = document.getElementById("ask-ella-anchor");
    if (anchor) mount(anchor);
  }

  scan();
  const obs = new MutationObserver(scan);
  obs.observe(document.body, { childList: true, subtree: true });
})();

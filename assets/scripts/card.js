(function () {
  var shareBtn = document.querySelector("[data-share]");
  var label = shareBtn ? shareBtn.querySelector("[data-share-label]") : null;
  var hint = document.querySelector("[data-share-hint]");

  function setLabel(text) {
    if (!label) return;
    var previous = label.getAttribute("data-default") || label.textContent;
    label.setAttribute("data-default", previous);
    label.textContent = text;
    window.setTimeout(function () {
      label.textContent = previous;
    }, 1600);
  }

  function legacyCopy(url) {
    var input = document.createElement("textarea");
    input.value = url;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.inset = "0";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.focus();
    input.select();
    var done = false;
    try { done = document.execCommand("copy"); } catch (err) { done = false; }
    document.body.removeChild(input);
    return done;
  }

  function startCopy(url) {
    var synced = legacyCopy(url);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(url).then(function () {
        return true;
      }).catch(function () {
        return synced;
      });
    }
    return Promise.resolve(synced);
  }

  if (shareBtn && !navigator.share) {
    if (label) label.textContent = "کپی لینک کارت";
    if (hint) hint.textContent = "اگر اشتراک نزدیک گوشی باز نشد، لینک کارت کپی می‌شود تا در پیام بفرستید.";
  }

  if (shareBtn) {
    shareBtn.addEventListener("click", function (event) {
      var url = shareBtn.getAttribute("data-share-url") || location.href;
      var payload = {
        title: shareBtn.getAttribute("data-share-title") || document.title,
        text: shareBtn.getAttribute("data-share-text") || "",
        url: url
      };
      event.preventDefault();
      var pendingCopy = startCopy(url);
      if (!navigator.share) {
        pendingCopy.then(function (ok) {
          setLabel(ok ? "لینک کپی شد" : "کپی نشد");
        });
        return;
      }
      navigator.share(payload).catch(function (err) {
        if (err && err.name === "AbortError") return;
        pendingCopy.then(function (ok) {
          setLabel(ok ? "لینک کپی شد" : "کپی نشد");
        });
      });
    });
  }

  var dialog = document.getElementById("qrDialog");
  if (!dialog || !dialog.showModal) return;

  document.querySelectorAll("[data-qr-open]").forEach(function (node) {
    node.addEventListener("click", function () {
      dialog.showModal();
    });
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  var closeBtn = dialog.querySelector("[data-qr-close]");
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      dialog.close();
    });
  }
})();

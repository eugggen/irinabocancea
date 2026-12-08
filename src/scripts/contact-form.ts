function init() {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  const status = document.querySelector<HTMLElement>("[data-form-status]");
  if (!form || !status) return;
  if (form.dataset.bound === "true") return;

  const endpoint = form.dataset.endpoint;
  if (!endpoint) return;

  form.dataset.bound = "true";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const button = form.querySelector<HTMLButtonElement>("button[type='submit']");
    button?.setAttribute("disabled", "");
    status.hidden = true;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error(`Request failed: ${response.status}`);

      form.reset();
      status.textContent = form.dataset.success ?? "";
      status.dataset.state = "success";
      status.hidden = false;
    } catch {
      status.textContent = form.dataset.error ?? "";
      status.dataset.state = "error";
      status.hidden = false;
    } finally {
      button?.removeAttribute("disabled");
    }
  });
}

document.addEventListener("astro:page-load", init);

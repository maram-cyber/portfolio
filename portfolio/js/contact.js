(() => {
  const form = document.querySelector("#contact-form");
  if (!(form instanceof HTMLFormElement)) return;

  const fields = ["name", "email", "subject", "message"];
  const status = document.querySelector("#form-status");

  const getError = (field) => {
    const value = field.value.trim();
    if (!value) return "This field is required.";
    if (field.name === "name" && value.length < 2) return "Please enter at least 2 characters.";
    if (field.name === "subject" && value.length < 3) return "Please enter at least 3 characters.";
    if (field.name === "message" && value.length < 10) return "Please enter at least 10 characters.";
    if (field.name === "email" && !field.validity.valid) return "Please enter a valid email address.";
    return "";
  };

  fields.forEach((name) => {
    const field = form.elements.namedItem(name);
    if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return;
    field.addEventListener("input", () => {
      field.removeAttribute("aria-invalid");
      const error = document.querySelector(`#${name}-error`);
      if (error) error.textContent = "";
      if (status) status.textContent = "";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalidField = null;
    let hasErrors = false;

    fields.forEach((name) => {
      const field = form.elements.namedItem(name);
      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return;
      const errorText = getError(field);
      const error = document.querySelector(`#${name}-error`);
      if (error) error.textContent = errorText;
      if (errorText) {
        field.setAttribute("aria-invalid", "true");
        firstInvalidField = firstInvalidField || field;
        hasErrors = true;
      } else {
        field.removeAttribute("aria-invalid");
      }
    });

    if (hasErrors) {
      if (status) status.textContent = "Please correct the highlighted fields.";
      firstInvalidField?.focus();
      return;
    }

    if (status) status.textContent = "Your message is valid, but this demo has no sending service configured. Please use the email link instead.";
  });
})();

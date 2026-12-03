// Accessible client-side validation for the contact form.
// Each invalid field gets aria-invalid="true" and a visible error message
// linked with aria-describedby. An error summary (role="alert") lists every
// error with a link to its field and receives focus after a failed submit.

const form = document.getElementById("contact-form");
const summary = document.getElementById("error-summary");
const errorList = document.getElementById("error-list");
const status = document.getElementById("form-status");

const checks = [
  {
    id: "name",
    errorId: "name-error",
    test: () => document.getElementById("name").value.trim() !== "",
    message: "Enter your name."
  },
  {
    id: "email",
    errorId: "email-error",
    test: () => {
      const value = document.getElementById("email").value.trim();
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    },
    message: "Enter an email address in the format name@example.com."
  },
  {
    id: "reason-project",
    errorId: "reason-error",
    group: "reason",
    test: () => form.querySelector('input[name="reason"]:checked') !== null,
    message: "Choose a reason for contacting."
  },
  {
    id: "message",
    errorId: "message-error",
    test: () => document.getElementById("message").value.trim() !== "",
    message: "Enter a message."
  }
];

function setFieldState(check, isValid) {
  const error = document.getElementById(check.errorId);
  const fields = check.group
    ? form.querySelectorAll(`input[name="${check.group}"]`)
    : [document.getElementById(check.id)];

  fields.forEach((field) => {
    if (isValid) {
      field.removeAttribute("aria-invalid");
    } else {
      field.setAttribute("aria-invalid", "true");
    }
  });

  if (isValid) {
    error.textContent = "";
    error.hidden = true;
  } else {
    error.textContent = "Error: " + check.message;
    error.hidden = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorList.innerHTML = "";
  status.textContent = "";

  const failed = [];
  checks.forEach((check) => {
    const isValid = check.test();
    setFieldState(check, isValid);
    if (!isValid) {
      failed.push(check);
    }
  });

  if (failed.length > 0) {
    failed.forEach((check) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = "#" + check.id;
      link.textContent = check.message;
      link.addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById(check.id).focus();
      });
      item.appendChild(link);
      errorList.appendChild(item);
    });
    summary.hidden = false;
    summary.focus();
    return;
  }

  summary.hidden = true;
  form.reset();
  status.textContent = "Thank you. Your message has been sent.";
});

// Clear a field's error as soon as it is corrected.
// Text fields update while typing ("input") so the layout does not shift
// when the user moves on and clicks the next field.
checks.forEach((check) => {
  const fields = check.group
    ? form.querySelectorAll(`input[name="${check.group}"]`)
    : [document.getElementById(check.id)];
  const eventName = check.group ? "change" : "input";
  fields.forEach((field) => {
    field.addEventListener(eventName, () => {
      if (field.getAttribute("aria-invalid") === "true" && check.test()) {
        setFieldState(check, true);
      }
    });
  });
});

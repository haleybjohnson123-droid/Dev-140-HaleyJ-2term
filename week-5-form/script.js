// Workshop registration form validation.
// 1. The submit event is intercepted with event.preventDefault().
// 2. Required fields are checked for empty values.
// 3. Email, phone, and ZIP code are checked for the correct format.
// 4. Errors are shown in the page (not with alert()) and clear as soon as
//    the user starts correcting the field.
// 5. Bonus: a valid ZIP code is looked up with the Zippopotam.us API.

const form = document.querySelector("#registration-form");
const errorSummary = document.querySelector("#error-summary");
const errorList = document.querySelector("#error-list");
const successMessage = document.querySelector("#success-message");
const zipInput = document.querySelector("#zip");
const zipResult = document.querySelector("#zip-result");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ZIP_PATTERN = /^\d{5}$/;

// Each rule returns an error message, or an empty string if the value is valid.
const fields = [
  {
    id: "full-name",
    validate: (value) => (value === "" ? "Enter your full name." : "")
  },
  {
    id: "email",
    validate: (value) => {
      if (value === "") return "Enter your email address.";
      if (!EMAIL_PATTERN.test(value)) return "Enter an email address in the format name@example.com.";
      return "";
    }
  },
  {
    id: "phone",
    validate: (value) => {
      if (value === "") return ""; // optional
      const digits = value.replace(/\D/g, "");
      if (digits.length !== 10) return "Enter a 10-digit phone number, or leave this field blank.";
      return "";
    }
  },
  {
    id: "zip",
    validate: (value) => {
      if (value === "") return "Enter your ZIP code.";
      if (!ZIP_PATTERN.test(value)) return "Enter a 5-digit ZIP code using numbers only.";
      return "";
    }
  },
  {
    id: "session",
    validate: (value) => (value === "" ? "Choose a session." : "")
  }
];

function showError(id, message) {
  const input = document.getElementById(id);
  const error = document.getElementById(`${id}-error`);
  input.setAttribute("aria-invalid", "true");
  error.textContent = `Error: ${message}`;
  error.hidden = false;
}

function clearError(id) {
  const input = document.getElementById(id);
  const error = document.getElementById(`${id}-error`);
  input.removeAttribute("aria-invalid");
  error.textContent = "";
  error.hidden = true;
}

function showSummary(errors) {
  errorList.innerHTML = "";
  errors.forEach(({ id, message }) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#${id}`;
    link.textContent = message;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      document.getElementById(id).focus();
    });
    item.appendChild(link);
    errorList.appendChild(item);
  });
  errorSummary.hidden = false;
  errorSummary.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "";

  const errors = [];
  fields.forEach(({ id, validate }) => {
    const value = document.getElementById(id).value.trim();
    const message = validate(value);
    if (message) {
      showError(id, message);
      errors.push({ id, message });
    } else {
      clearError(id);
    }
  });

  if (errors.length > 0) {
    showSummary(errors);
    return;
  }

  errorSummary.hidden = true;
  const name = document.getElementById("full-name").value.trim();
  form.reset();
  zipResult.textContent = "";
  successMessage.textContent = `Thank you, ${name}. Your registration has been received.`;
});

// Clear a field's error as soon as the user starts correcting it.
fields.forEach(({ id }) => {
  const input = document.getElementById(id);
  const eventName = input.tagName === "SELECT" ? "change" : "input";
  input.addEventListener(eventName, () => {
    if (input.getAttribute("aria-invalid") === "true") {
      clearError(id);
    }
  });
});

// Bonus: look up the city and state for a valid ZIP code.
function lookUpZip(zip) {
  zipResult.textContent = "Looking up your ZIP code...";

  fetch(`https://api.zippopotam.us/us/${zip}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(response.status === 404 ? "not-found" : "request-failed");
      }
      return response.json();
    })
    .then((data) => {
      const place = data.places[0];
      zipResult.textContent = `Location: ${place["place name"]}, ${place["state abbreviation"]}`;
    })
    .catch((error) => {
      zipResult.textContent =
        error.message === "not-found"
          ? "We could not find that ZIP code. Please check it."
          : "The ZIP code lookup is not available right now. You can still register.";
    });
}

zipInput.addEventListener("input", () => {
  const value = zipInput.value.trim();
  if (ZIP_PATTERN.test(value)) {
    lookUpZip(value);
  } else {
    zipResult.textContent = "";
  }
});

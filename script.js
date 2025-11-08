//ELEMENT SELECTORS
let form = document.querySelector("#signupForm");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let submitBtn = document.querySelector("#submitBtn");

//Rule Elements (for password checks)
const ruleLength = document.querySelector("#rule-length .dot");
const ruleUpper = document.querySelector("#rule-upper .dot");
const ruleLower = document.querySelector("#rule-lower .dot");
const ruleNumber = document.querySelector("#rule-number .dot");
const ruleSpecial = document.querySelector("#rule-special .dot");

const strengthBar = document.querySelector("#strengthBar");

// Help text elements. Use fallback (null checks) so code won't crash if id is missing.
const emailHelp = document.querySelector("#emailHelp") || null;
const passwordHelp = document.querySelector("#passwordHelp") || null;
const footer = document.querySelector(".footer") || null;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // simple email check
const hasUpperCase = /[A-Z]/;
const hasLowerCase = /[a-z]/;
const hasNumber = /\d/;
const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/;
const hasMinLength = /.{10,}/;

function toggleRule(el, condition) {
  if (!el) return; // guard in case element not found
  if (condition) el.classList.add("ok");
  else el.classList.remove("ok");
}

function checkPassword(pwd) {
  // Toggle individual rule dots ...updates dots + strength bar
  toggleRule(ruleLength, hasMinLength.test(pwd));
  toggleRule(ruleUpper, hasUpperCase.test(pwd));
  toggleRule(ruleLower, hasLowerCase.test(pwd));
  toggleRule(ruleNumber, hasNumber.test(pwd));
  toggleRule(ruleSpecial, hasSpecialChar.test(pwd));

  const results = [
    hasMinLength.test(pwd),
    hasUpperCase.test(pwd),
    hasLowerCase.test(pwd),
    hasNumber.test(pwd),
    hasSpecialChar.test(pwd),
  ];

  // Count how many rules passed
  const passed = results.filter(Boolean).length; // filter(Boolean) keeps truthy values
  const strength = (passed / results.length) * 100; // percent 0-100

  // Update strength bar width
  if (strengthBar) {
    strengthBar.style.width = strength + "%";
  }

  //changing the color of strength bar
  if (strengthBar) {
    if (strength < 40) {
      strengthBar.style.background = "#ef4444"; // red
    } else if (strength < 80) {
      strengthBar.style.background = "#f59e0b"; // yellow
    } else {
      strengthBar.style.background = "#10b981"; // green
    }
  }

  // Return true only when all rules pass
  return passed === results.length;
}

// Email check
function checkEmail(emailVal) {
  return emailRegex.test(emailVal);
}

//adding feature of sign up button enable and diabled
function updateButtonState() {
  const isEmailValid = checkEmail(email.value.trim());
  const isPasswordValid = checkPassword(password.value.trim());

  if (isEmailValid && isPasswordValid) {
    submitBtn.removeAttribute("disabled");
  } else {
    submitBtn.setAttribute("disabled", "true");
  }
}

//event listeners add

email.addEventListener("input", function () {
  if (emailHelp) emailHelp.style.display = "none";
  updateButtonState();
});

password.addEventListener("input", function () {
  checkPassword(password.value);
  updateButtonState();
});

/*............*/

form.addEventListener("submit", function (dets) {
  dets.preventDefault();

  // const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{10,}$/; added in parts above

  const emailVal = email.value.trim();
  const passwordVal = password.value.trim();

  let isValid = true;

  // Email validation
  if (!checkEmail(emailVal)) {
    if (emailHelp) {
      emailHelp.textContent = "❌ Please enter a valid email (you@domain.com).";
      emailHelp.style.display = "initial";
    }
    isValid = false;
  } else {
    if (emailHelp) {
      emailHelp.textContent = "good!";
      emailHelp.style.display = "none";
    }
  }

  if (isValid) {
    // All checks pass - ready to do whatever you want next

    document.querySelector(".footer").textContent = "everthing is fine";

    if (footer) {
      footer.textContent = "Please fix the highlighted errors and try again.";
    }
  }
});

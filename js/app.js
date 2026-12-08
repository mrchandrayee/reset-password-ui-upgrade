(() => {
  const tests = {
    length: value => value.length >= 8,
    upper: value => /[A-Z]/.test(value),
    lower: value => /[a-z]/.test(value),
    number: value => /[0-9]/.test(value),
    special: value => /[^A-Za-z0-9]/.test(value)
  };
  const basicKeys = ["length", "upper", "lower", "number", "special"];
  const premiumKeys = ["length", "upper", "number", "special"];
  const levels = ["Weak", "Fair", "Good", "Strong", "Strong"];

  const basicPassword = document.getElementById("basic-password");
  const basicConfirm = document.getElementById("basic-confirm");
  const premiumPassword = document.getElementById("premium-password");
  const premiumConfirm = document.getElementById("premium-confirm");

  function validatePassword(value) {
    return Object.fromEntries(Object.entries(tests).map(([key, test]) => [key, test(value)]));
  }

  function scorePassword(value) {
    if (!value) return 0;
    return Object.values(validatePassword(value)).filter(Boolean).length;
  }

  function updateRuleList(list, results, keys) {
    list.querySelectorAll("[data-rule]").forEach(item => {
      item.classList.toggle("met", Boolean(results[item.dataset.rule]));
    });
  }

  function updateBasic() {
    const value = basicPassword.value;
    const results = validatePassword(value);
    updateRuleList(document.getElementById("basic-rules"), results, basicKeys);
    const score = scorePassword(value);
    const strength = document.getElementById("basic-strength");
    strength.style.width = `${score / 5 * 100}%`;
    strength.style.background = score <= 1 ? "#e05a62" : score <= 3 ? "#e8a33d" : "#159b61";
    document.getElementById("basic-strength-label").textContent = value ? levels[Math.min(score, 4)] : "Strength";
    updateMismatch(basicPassword, basicConfirm, document.getElementById("basic-error"));
    document.getElementById("basic-success").hidden = true;
  }

  function updatePremium() {
    const value = premiumPassword.value;
    const results = validatePassword(value);
    updateRuleList(document.getElementById("premium-rules"), results, premiumKeys);
    const score = premiumKeys.filter(key => results[key]).length;
    const bars = document.querySelectorAll(".meter-bars i");
    bars.forEach((bar, index) => {
      bar.style.background = index < score
        ? (score <= 1 ? "#e05a62" : score <= 2 ? "#e8a33d" : "#239b78")
        : "#e5e7ed";
    });
    document.getElementById("premium-strength-label").textContent = value
      ? ["Weak", "Weak", "Fair", "Good", "Strong"][score]
      : "Strength";
    updateMismatch(premiumPassword, premiumConfirm, document.getElementById("premium-error"));
    document.getElementById("premium-success").hidden = true;
  }

  function updateMismatch(password, confirm, error) {
    if (!confirm.value) {
      error.textContent = "";
      return;
    }
    error.textContent = password.value === confirm.value ? "" : "Passwords do not match.";
  }

  basicPassword.addEventListener("input", updateBasic);
  basicConfirm.addEventListener("input", () => {
    updateMismatch(basicPassword, basicConfirm, document.getElementById("basic-error"));
    document.getElementById("basic-success").hidden = true;
  });
  premiumPassword.addEventListener("input", updatePremium);
  premiumConfirm.addEventListener("input", () => {
    updateMismatch(premiumPassword, premiumConfirm, document.getElementById("premium-error"));
    document.getElementById("premium-success").hidden = true;
  });

  document.querySelectorAll("[data-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.toggle);
      const showing = input.type === "password";
      input.type = showing ? "text" : "password";
      button.setAttribute("aria-label", showing ? "Hide password" : "Show password");
      button.textContent = showing ? "⊘" : "◉";
      input.focus();
    });
  });

  document.getElementById("basic-form").addEventListener("submit", event => {
    event.preventDefault();
    const error = document.getElementById("basic-error");
    const results = validatePassword(basicPassword.value);
    if (!basicKeys.every(key => results[key])) {
      error.textContent = "Please meet all password requirements.";
      return;
    }
    if (basicPassword.value !== basicConfirm.value) {
      error.textContent = "Passwords do not match.";
      return;
    }
    error.textContent = "";
    document.getElementById("basic-success").hidden = false;
  });

  document.getElementById("premium-form").addEventListener("submit", event => {
    event.preventDefault();
    const error = document.getElementById("premium-error");
    const results = validatePassword(premiumPassword.value);
    if (!premiumKeys.every(key => results[key])) {
      error.textContent = "Please meet all password requirements.";
      return;
    }
    if (premiumPassword.value !== premiumConfirm.value) {
      error.textContent = "Passwords do not match.";
      return;
    }
    error.textContent = "";
    document.getElementById("premium-success").hidden = false;
  });

  document.querySelectorAll(".variant-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const premium = tab.dataset.variant === "premium";
      document.getElementById("basic-screen").hidden = premium;
      document.getElementById("premium-screen").hidden = !premium;
      document.querySelectorAll(".variant-tab").forEach(item => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      document.getElementById("code-title").textContent = premium ? "PREMIUM CODE" : "BASIC CODE";
    });
  });

  updateBasic();
  updatePremium();
})();

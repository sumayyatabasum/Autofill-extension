function autofillForm() {
  const questions = document.querySelectorAll('[role="listitem"]');

  questions.forEach((question) => {
    const label = question.innerText.toLowerCase();
    const input = question.querySelector("input, textarea");

    if (!input) return;

    if (
      label.includes("full name") ||
      label.includes("name") ||
      label.includes("your answer")
    ) {
      input.value = "Shaik Sumayya Tabasum";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }

    if (label.includes("email") || label.includes("e-mail")) {
      input.value = "sumayya@example.com";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }

    if (label.includes("contact") || label.includes("phone")) {
      input.value = "8074119213";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }

    if (label.includes("skill") || label.includes("experience")) {
      input.value = "JavaScript, HTML, CSS, Chrome Extensions";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });
}
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "autofill") {
    autofillForm();
    sendResponse({ status: "Form autofilled" });
  }
});

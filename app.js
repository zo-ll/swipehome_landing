/* SwipeHome landing page */

// Set this to your Formspree or Tally endpoint before launch, for example
// "https://formspree.io/f/abcdwxyz". While it is empty, the form only shows
// the success state and sends nothing.
const FORM_ENDPOINT = "";

const form = document.getElementById("waitlist-form");
const thanks = document.getElementById("thanks");
const errorNote = document.getElementById("form-error");
const status = document.getElementById("deck-status");
const deck = document.getElementById("deck");

/** Analytics hook. Listen with: window.addEventListener("swipehome:event", ...) */
function track(name, props = {}) {
  window.dispatchEvent(new CustomEvent("swipehome:event", { detail: { name, props } }));
}

/* ---------- UTM ---------- */

const params = new URLSearchParams(location.search);
const utm = params.get("utm_source") || "direct";
const utmField = document.getElementById("utm-source");
if (utmField) utmField.value = utm;

/* ---------- swipe demo ---------- */

let reviewed = 0;
let interested = 0;

if (deck) {
  deck.addEventListener("click", (event) => {
    const button = event.target.closest(".chip");
    if (!button) return;

    const card = button.closest(".flat");
    if (!card || card.dataset.done === "1") return;

    const liked = button.classList.contains("chip-like");
    card.dataset.done = "1";
    card.classList.add(liked ? "liked" : "passed");
    card.querySelectorAll(".chip").forEach((chip) => { chip.disabled = true; });

    reviewed += 1;
    if (liked) interested += 1;

    if (status) {
      status.textContent = `${reviewed} of 3 reviewed · ${interested} interested`;
    }

    track("swipe", { liked, flat: card.dataset.flat, position: reviewed });
  });
}

/* ---------- waitlist ---------- */

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (errorNote) errorNote.hidden = true;

    const submit = form.querySelector('button[type="submit"]');
    if (submit) {
      submit.disabled = true;
      submit.textContent = "Joining…";
    }

    try {
      if (FORM_ENDPOINT) {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form),
        });
        if (!response.ok) throw new Error("Request failed");
      }

      const data = new FormData(form);
      track("waitlist", {
        role: String(data.get("role") || ""),
        city: String(data.get("city") || ""),
        utm_source: String(data.get("utm_source") || utm),
      });

      form.hidden = true;
      if (thanks) thanks.hidden = false;
    } catch (error) {
      if (errorNote) errorNote.hidden = false;
      if (submit) {
        submit.disabled = false;
        submit.textContent = "Join the waitlist";
      }
    }
  });
}

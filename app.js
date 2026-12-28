/* SwipeHome landing page */

// Fires an event when a visitor opens the survey, so an analytics tool can count it.
// Listen with: window.addEventListener("swipehome:event", (e) => console.log(e.detail))
const source = new URLSearchParams(location.search).get("utm_source") || "direct";

document.querySelectorAll("[data-survey]").forEach((link) => {
  link.addEventListener("click", () => {
    window.dispatchEvent(new CustomEvent("swipehome:event", {
      detail: { name: "survey_open", props: { position: link.dataset.survey, utm_source: source } },
    }));
  });
});

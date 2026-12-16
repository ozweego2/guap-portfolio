const form = document.querySelector("#feedback");
const status = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "Поля заполнены корректно. Сообщение не отправлено.";
});

form.addEventListener("input", () => {
  status.textContent = "Учебная форма. Данные не отправляются.";
});

const nameInput = document.querySelector("#bookmarkName");
const urlInput = document.querySelector("#bookmarkURL");
const addBtn = document.querySelector("#submitBtn");
const tableBody = document.querySelector("#tableContent");
const closeModalBtn = document.querySelector("#closeBtn");
const modalBox = document.querySelector(".box-info");
let savedBookmarks = JSON.parse(localStorage.getItem("bookmarksData")) || [];

savedBookmarks.forEach((_, idx) => renderBookmark(idx));


const capitalizeWord = (text) => text.charAt(0).toUpperCase() + text.slice(1);
const resetInputs = () => {
  nameInput.value = "";
  urlInput.value = "";
  nameInput.classList.remove("is-valid");
  urlInput.classList.remove("is-valid");
};

const validateField = (input, regex) => {
  if (regex.test(input.value)) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
  }
};


const renderBookmark = (index) => {
  const { siteTitle, siteURL } = savedBookmarks[index];
  const validLink = siteURL.match(/^https?:\/\//)
    ? siteURL
    : `https://${siteURL}`;

  const row = `
    <tr>
      <td>${index + 1}</td>
      <td>${siteTitle}</td>
      <td>
        <button class="btn btn-visit" data-index="${index}">
          <i class="fa-solid fa-eye pe-2"></i>Visit
        </button>
      </td>
      <td>
        <button class="btn btn-delete" data-index="${index}">
          <i class="fa-solid fa-trash-can"></i>Delete
        </button>
      </td>
    </tr>
  `;

  tableBody.insertAdjacentHTML("beforeend", row);
  attachRowEvents();
};

const addBookmark = () => {
  const nameValid = nameInput.classList.contains("is-valid");
  const urlValid = urlInput.classList.contains("is-valid");

  if (!nameValid || !urlValid) {
    modalBox.classList.remove("d-none");
    return;
  }

  const newBookmark = {
    siteTitle: capitalizeWord(nameInput.value.trim()),
    siteURL: urlInput.value.trim(),
  };

  savedBookmarks.push(newBookmark);
  localStorage.setItem("bookmarksData", JSON.stringify(savedBookmarks));

  renderBookmark(savedBookmarks.length - 1);
  resetInputs();
};

const removeBookmark = (e) => {
  const index = e.target.dataset.index;
  savedBookmarks.splice(index, 1);
  localStorage.setItem("bookmarksData", JSON.stringify(savedBookmarks));
  refreshTable();
};

const openBookmark = (e) => {
  const index = e.target.dataset.index;
  const url = savedBookmarks[index].siteURL;
  const finalURL = url.match(/^https?:\/\//) ? url : `https://${url}`;
  window.open(finalURL, "_blank");
};

const refreshTable = () => {
  tableBody.innerHTML = "";
  savedBookmarks.forEach((_, idx) => renderBookmark(idx));
};

const attachRowEvents = () => {
  document.querySelectorAll(".btn-delete").forEach((btn) =>
    btn.addEventListener("click", removeBookmark)
  );
  document.querySelectorAll(".btn-visit").forEach((btn) =>
    btn.addEventListener("click", openBookmark)
  );
};

const closeModal = () => modalBox.classList.add("d-none");


addBtn.addEventListener("click", addBookmark);

const nameRegex = /^\w{3,}(\s+\w+)*$/;
const urlRegex = /^(https?:\/\/)?(w{3}\.)?\w+\.\w{2,}\/?(:\d{2,5})?(\/\w+)*$/;

nameInput.addEventListener("input", () => validateField(nameInput, nameRegex));
urlInput.addEventListener("input", () => validateField(urlInput, urlRegex));

closeModalBtn.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => e.key === "Escape" && closeModal());
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("box-info")) closeModal();
});

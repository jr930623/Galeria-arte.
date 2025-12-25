const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");

const obras = {
  noche: {
    img: "WhatsApp Image 2025-12-14 at 14.09.14.jpeg",
    title: "La noche estrellada",
    text: "Pintada en 1889, esta obra refleja el estado emocional de Van Gogh durante su estancia en un hospital psiquiátrico.",
  },
  girasoles: {
    img: "WhatsApp Image 2025-12-14 at 14.10.10.jpeg",
    title: "Los girasoles",
    text: "Esta serie simboliza gratitud y amistad. Van Gogh utilizó tonos amarillos intensos.",
  },
  dormitorio: {
    img: "WhatsApp Image 2025-12-14 at 14.15.53.jpeg",
    title: "El dormitorio en Arlés",
    text: "Van Gogh buscó transmitir calma y simplicidad usando colores planos.",
  },
};

function openModal(key) {
  modalImg.src = obras[key].img;
  modalTitle.textContent = obras[key].title;
  modalText.textContent = obras[key].text;
  modal.style.display = "flex";
}

function closeModal() {
  modal.style.display = "none";
}

function like(event) {
  event.stopPropagation();
  const span = event.currentTarget.querySelector("span");
  span.textContent = Number(span.textContent) + 1;
}

let currentImages = [];
let currentIndex = 0;

function openGallery(images, title, skill, improve) {

    currentImages = images;
    currentIndex = 0;

    document.getElementById("photoModal").style.display = "flex";

    document.getElementById("modalImage").src =
        currentImages[currentIndex];

    document.getElementById("modalTitle").textContent =
        title;

    document.getElementById("modalSkill").textContent =
        skill;

    document.getElementById("modalImprove").textContent =
        improve;
}

function nextImage(event) {

    event.stopPropagation();

    currentIndex++;

    if(currentIndex >= currentImages.length){
        currentIndex = 0;
    }

    document.getElementById("modalImage").src =
        currentImages[currentIndex];
}

function previousImage(event) {

    event.stopPropagation();

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = currentImages.length - 1;
    }

    document.getElementById("modalImage").src =
        currentImages[currentIndex];
}

function closeModal() {
    document.getElementById("photoModal").style.display = "none";
}

window.onclick = function(event) {

    const modal =
        document.getElementById("photoModal");

    if(event.target === modal){
        modal.style.display = "none";
    }
}
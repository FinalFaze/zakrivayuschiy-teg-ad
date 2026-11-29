const heartTemplate = document.querySelector('#heart-shape');
const heartShape = heartTemplate.content.querySelector('svg');
const likeIcons = document.querySelectorAll('.like-icon');

likeIcons.forEach((icon) => {
  for (const part of heartShape.children) {
    icon.append(part.cloneNode(true));
  }
});

const memoryDialog = document.querySelector('.dialog');
const saveButton = document.querySelector('.memory__button');

saveButton.addEventListener('click', () => {
  memoryDialog.showModal();
});

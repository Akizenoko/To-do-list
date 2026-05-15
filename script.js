'use strict';

const addPanel = document.getElementById('AddPanel');
const finishedSection = document.getElementById('FinishedSection');
const activeList = document.getElementById('TheList');
const finishedList = document.getElementById('TheCheckedList');
const addButton = document.getElementById('AddListbtn');
const showFinishedButton = document.getElementById('CheckFinishedbtn');
const clearButton = document.getElementById('Clearbtn');
const cancelAddButton = document.getElementById('CancelAdd');
const confirmAddButton = document.getElementById('ConfirmAdd');
const detailsInput = document.getElementById('TheDetails');

let finishedVisible = false;

addButton.addEventListener('click', () => {
    addPanel.classList.toggle('hidden');
    if (!addPanel.classList.contains('hidden')) {
        detailsInput.focus();
    }
});

cancelAddButton.addEventListener('click', () => {
    resetAddForm();
});

confirmAddButton.addEventListener('click', () => {
    const text = detailsInput.value.trim();
    if (!text) {
        alert('Details cannot be empty');
        detailsInput.focus();
        return;
    }
    createTask(text);
    resetAddForm();
});

showFinishedButton.addEventListener('click', () => {
    finishedVisible = !finishedVisible;
    finishedSection.classList.toggle('hidden', !finishedVisible);
    showFinishedButton.textContent = finishedVisible ? 'Hide Finished' : 'Show Finished';
});

clearButton.addEventListener('click', () => {
    if (confirm('Clear all tasks? This will remove active and finished items.')) {
        activeList.innerHTML = '';
        finishedList.innerHTML = '';
    }
});

function resetAddForm() {
    addPanel.classList.add('hidden');
    detailsInput.value = '';
}

function createTask(text) {
    const task = document.createElement('div');
    task.className = 'Objective';
    task.innerHTML = `
        <i class="fa-solid fa-angle-right"></i>
        <div class="DetailsInner">
            <input type="checkbox" aria-label="Mark task finished" />
            <p class="Details"></p>
        </div>
        <button class="Removebtn">Remove</button>
    `;

    const checkbox = task.querySelector('input[type="checkbox"]');
    const details = task.querySelector('.Details');
    const remove = task.querySelector('.Removebtn');

    details.textContent = text;
    activeList.prepend(task);

    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            addFinishedItem(text);
            task.classList.add('fade-out');
            setTimeout(() => task.remove(), 180);
        }
    });

    remove.addEventListener('click', () => task.remove());
}

function addFinishedItem(text) {
    const finishedItem = document.createElement('div');
    finishedItem.className = 'FinishedItem';
    finishedItem.innerHTML = `
        <i class="fa-regular fa-circle-check"></i>
        <p class="Details">${text}</p>
        <button class="FinishedRemoveBtn">Remove</button>
    `;

    const removeButton = finishedItem.querySelector('.FinishedRemoveBtn');
    removeButton.addEventListener('click', () => finishedItem.remove());
    finishedList.prepend(finishedItem);

    if (!finishedVisible) {
        showFinishedButton.click();
    }
}

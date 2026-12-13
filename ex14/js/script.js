const cacThe = document.querySelectorAll('.the');

function chon(theDuocChon) {
    cacThe.forEach(the => {
        the.classList.toggle('duoc-chon', the === theDuocChon && !theDuocChon.classList.contains('duoc-chon'));
    });
}

cacThe.forEach((the, i) => {
    the.dataset.stt = i + 1;
    the.addEventListener('click', () => chon(the));
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        cacThe.forEach(the => the.classList.remove('duoc-chon'));
    }
});

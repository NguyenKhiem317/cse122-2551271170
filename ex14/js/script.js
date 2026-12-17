const cacThe = document.querySelectorAll('.the');

function chon(theDuocChon) {
    cacThe.forEach(the => {
        the.classList.toggle('duoc-chon', the === theDuocChon && !theDuocChon.classList.contains('duoc-chon'));
    });
}

cacThe.forEach((the, i) => {
    const tieuDe = the.querySelector('h2');
    if (!/^\d+\./.test(tieuDe.textContent.trim())) {
        tieuDe.textContent = `${i + 1}. ${tieuDe.textContent}`;
    }
    the.addEventListener('click', () => chon(the));
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        cacThe.forEach(the => the.classList.remove('duoc-chon'));
    }
});

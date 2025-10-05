document.addEventListener('DOMContentLoaded', function () {
    const section = document.querySelector('.cekim-section');
    const curuk = document.querySelector('.curuk-img');
    if (!section || !curuk) return;

    const startPercent = 0.3;

    function updateCurukPosition() {
        const rect = section.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        if (rect.bottom <= 0 || rect.top >= windowHeight) {
            curuk.style.transform = `translate(0, 0)`;
            return;
        }


        let visibleRatio = 1 - rect.top / windowHeight;


        visibleRatio = Math.max(0, visibleRatio - startPercent) / (1 - startPercent);


        const moveX = -visibleRatio * 300;
        const moveY = -visibleRatio * 200;

        curuk.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }

    window.addEventListener('scroll', updateCurukPosition);
    window.addEventListener('resize', updateCurukPosition);
    updateCurukPosition();
});

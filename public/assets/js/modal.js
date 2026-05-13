(function () {
    "use strict";

    var exampleModal = document.getElementById('formmodal')
    if (exampleModal) {
        exampleModal.addEventListener('show.bs.modal', function (event) {
            var button = event.relatedTarget
            if (button) {
                var recipient = button.getAttribute('data-bs-whatever')
                var modalTitle = exampleModal.querySelector('.modal-title')
                var modalBodyInput = exampleModal.querySelector('.modal-body input')
                if (modalTitle) modalTitle.textContent = 'New message to ' + recipient
                if (modalBodyInput) modalBodyInput.value = recipient
            }
        })
    }

    // Animated modals 
    /* showing modal effects */
    document.querySelectorAll(".modal-effect").forEach(e => {
        e.addEventListener('click', function (e) {
            e.preventDefault();
            let effect = this.getAttribute('data-bs-effect');
            let demoModal = document.querySelector("#modaldemo8");
            if (demoModal) {
                demoModal.classList.add(effect);
            }
        });
    })

    /* hide modal effects */
    var demoModal8 = document.getElementById("modaldemo8");
    if (demoModal8) {
        demoModal8.addEventListener('hidden.bs.modal', function (e) {
            if (this.classList && this.classList.value) {
                let removeClass = this.classList.value.match(/(^|\s)effect-\S+/g);
                if (removeClass && removeClass[0]) {
                    this.classList.remove(removeClass[0].trim());
                }
            }
        });
    }
})();
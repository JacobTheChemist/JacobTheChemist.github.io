// Pop-ups are <dialog> elements opened by ordinary links such as <a href="#vareni">.
// The part of the address after # decides which one is open, so shared links
// and the browser's back button work too.
let openedFromPage = false;

function syncDialog() {
    const target = document.getElementById(window.location.hash.slice(1));

    document.querySelectorAll('dialog[open]').forEach(dialog => {
        if (dialog !== target) {
            dialog.close();
        }
    });

    if (target instanceof HTMLDialogElement && !target.open) {
        target.showModal();
    }
}

window.addEventListener('hashchange', () => {
    openedFromPage = true;
    syncDialog();
});

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('dialog').forEach(dialog => {
        dialog.addEventListener('click', event => {
            // A click on the dialog itself, not its content, is a click outside
            if (event.target === dialog || event.target.closest('.dialog-close')) {
                dialog.close();
            }
        });

        // Runs for the close button, a click outside and Esc
        dialog.addEventListener('close', () => {
            if (window.location.hash !== '#' + dialog.id) {
                return;
            }
            if (openedFromPage) {
                window.history.back();
            } else {
                window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
        });
    });

    // On phones, the "collapsed" class means the menu is open
    const toggleButton = document.querySelector('.toggle-button');
    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            document.getElementById('navbar-list').classList.toggle('collapsed');
        });
    }

    syncDialog();
});

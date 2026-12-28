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

function ageOn(today) {
    const birth = { year: 2005, month: 2, day: 21 };
    const month = today.getMonth() + 1; // JavaScript counts months from 0
    const hadBirthday = month > birth.month || (month === birth.month && today.getDate() >= birth.day);
    return today.getFullYear() - birth.year - (hadBirthday ? 0 : 1);
}

document.addEventListener('DOMContentLoaded', () => {
    // The age and year written in the HTML are only fallbacks for when this does not run
    const age = document.getElementById('age');
    if (age) {
        age.textContent = ageOn(new Date());
    }

    const year = document.getElementById('year');
    if (year) {
        year.textContent = new Date().getFullYear();
    }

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

    // Buttons next to an email address copy it
    document.querySelectorAll('.copy').forEach(button => {
        const address = button.previousElementSibling;
        button.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(address.textContent);
                button.textContent = 'Zkopírováno';
                setTimeout(() => { button.textContent = 'Kopírovat'; }, 2000);
            } catch {
                // Copying is not allowed here, so select the address instead
                window.getSelection().selectAllChildren(address);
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

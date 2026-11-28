
function clearErrors(form) {
    form.querySelectorAll(".invalid").forEach(function (input) {
        input.classList.remove("invalid");
    });

    form.querySelectorAll(".field-error").forEach(function (error) {
        error.remove();
    });

    form.querySelectorAll(".form-success").forEach(function (message) {
        message.remove();
    });
}

function showError(input, message) {
    input.classList.add("invalid");

    const error = document.createElement("small");
    error.className = "field-error";
    error.textContent = message;

    input.after(error);
}

function showSuccess(form, message) {
    const success = document.createElement("p");
    success.className = "form-success";
    success.textContent = message;

    form.append(success);
}

async function registerUser(event, form) {
    event.preventDefault();
    clearErrors(form);

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form)
        });

        if (response.status === 422) {
            const errors = await response.json();

            for (const [field, message] of Object.entries(errors)) {
                const input = form.elements.namedItem(field);

                if (input) {
                    showError(input, message);
                }
            }
            return;
        }

        if (response.ok) {
            form.reset();

            document.getElementById("login-tab").checked = true;

            const loginForm = document.getElementById("login-form");
            clearErrors(loginForm);
            showSuccess(loginForm, "Konto utworzone. Możesz się zalogować.");
        }
        else {
            alert("Błąd serwera: " + response.status);
        }
    }
    catch (error) {
        console.error(error);
        alert("Nie udało się połączyć z serwerem.");
    }
}

async function loginUser(event, form) {
    event.preventDefault();
    clearErrors(form);

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form)
        });

        if (response.status === 401) {
            const result = await response.json();
            const input = form.elements.namedItem("password");

            if (input) {
                showError(input, result.error);
            }
            return;
        }

        if (response.ok) {
            const result = await response.json();

            if (result.token) {
                window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1";
            } else {
                alert("Serwer nie zwrócił tokenu JWT.");
            }
        }
        else {
            alert("Błąd serwera: " + response.status);
        }
    }
    catch (error) {
        console.error(error);
        alert("Nie udało się połączyć z serwerem.");
    }
}

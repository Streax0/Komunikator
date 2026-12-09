
const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content ?? "";
const savedSettings = window.savedSettings ?? {};





//kod wujka lukiego 
async function saveSettings(payload) { //funckcja zapisujaca ustawienia do bazy danych 
    const response = await fetch("settings_save.php", { //zmienna zostaje utworzona po przetworzeniu innej strony
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({ ...payload, csrf_token: csrfToken })
    });
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Nie udało się zapisać ustawień.");
    }
    return result;
}

function setCheckedValue(name, value) {
    const input = document.querySelector(`input[name="${name}"][value="${value}"]`);
    if (input) {
        input.checked = true;
    }
}


// Toogle settings menu view
const przyciski = document.querySelectorAll(".menub");
const kartymain = document.querySelectorAll(".ekrany");

przyciski.forEach((przycisk, index) => {
    przycisk.addEventListener("click", () => {
        kartymain.forEach((karta, kartaIndex) => {
            karta.style.display = index === kartaIndex ? 'block' : 'none';
        });
    });
});

//kod lukiego

function bindSettingsForm() {
    document.querySelectorAll("[data-settings-form]").forEach(form => {
        form.addEventListener("submit", async event => {
            event.preventDefault();
            const status = form.querySelector(".settings-status");
            const type = form.dataset.settingsForm;
            const field = type === "aktywnosc" ? "activity"
                : type === "powiadomienia" ? "notifications"
                : "appearance";
            const selected = form.querySelector(`[name="${field}"]:checked`);

            if (!selected) {
                status.textContent = "Wybierz ustawienie.";
                return;
            }

            try {
                const payload = type === "aktywnosc"
                    ? { action: "settings", aktywnosc: selected.value }
                    : type === "powiadomienia"
                        ? { action: "settings", powiadomienia: Number(selected.value) }
                        : { action: "settings", motyw: Number(selected.value) };

                await saveSettings(payload);
                savedSettings[type] = type === "aktywnosc" ? selected.value : Number(selected.value);
                if (type === "motyw") {
                    localStorage.setItem("komunikator-theme", Number(selected.value) === 1 ? "dark" : "light");
                    document.documentElement.dataset.theme = Number(selected.value) === 1 ? "dark" : "light";
                }
                status.textContent = "Zapisano.";
            } catch (error) {
                status.textContent = error.message;
            }
        });
    });
}

function bindPasswordForm() {
    const form = document.getElementById("password-form");
    if (!form){
        return
    };

    form.addEventListener("submit", async event => {
        event.preventDefault();
        const status = form.querySelector(".settings-status");
        const oldPassword = form.elements.oldpassword.value;
        const newPassword = form.elements.newpassword.value;
        const confirmPassword = form.elements.confirmnewpassword.value;

        if (newPassword !== confirmPassword) {
            status.textContent = "Nowe hasła nie są zgodne.";
            return;
        }

        try {
            await saveSettings({
                action: "password",
                old_password: oldPassword,
                new_password: newPassword
            });
            form.reset();
            status.textContent = "Zmieniono hasło.";
        } catch (error) {
            status.textContent = error.message;
        }
    });
}
setCheckedValue("activity", savedSettings.aktywnosc);
setCheckedValue("notifications", String(savedSettings.powiadomienia ?? 1));
setCheckedValue("appearance", String(savedSettings.motyw ?? 0));
setCheckedValue("appearance", String(savedSettings.motyw ?? 0));

const themeToggle = document.querySelector(".theme-toggle");
if (themeToggle) {
    themeToggle.checked = Number(savedSettings.motyw) === 1;
}

bindPasswordForm();
bindSettingsForm();




const sidebutton = document.getElementById("sidebutton");




sidebutton.addEventListener("click", () => { //funckja, ktora po nacisnieciu przycisku , pobiera elementy i sprawdza ich style, i na podstawie sylow, wysuwa lub chowa side panel
    const sidepanel = document.getElementById("side");
    const sidecontent = document.getElementById("side-content");
    if (sidepanel.style.width === "250px") {
        sidepanel.style.width = "52px";
        sidebutton.innerHTML = "↷";
        sidecontent.style.display = "none";
    } else {
        sidepanel.style.width = "250px";
        sidebutton.innerHTML = "⤬"; 
        sidecontent.style.display = "block";
    }
})
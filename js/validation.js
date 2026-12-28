document.querySelectorAll('.auth-form, .data-form').forEach(form => {
    const fields = Array.from(form.querySelectorAll('input[required], select[required], textarea[required]'))
        .filter(field => !field.disabled);

    const setCustomRules = () => {
        fields.forEach(field => {
            field.setCustomValidity('');

            if (['title', 'comment'].includes(field.name) && !field.value.trim()) {
                field.setCustomValidity('Заполните поле.');
            }
        });

        const password = form.elements.password;
        const repeatPassword = form.elements.repeatPassword;

        if (password && repeatPassword) {
            const feedback = document.getElementById('repeatPassword-error');
            if (!repeatPassword.value) {
                feedback.textContent = 'Подтвердите пароль.';
            } else {
                feedback.textContent = 'Пароли должны совпадать.';
                if (password.value !== repeatPassword.value) {
                    repeatPassword.setCustomValidity('Пароли должны совпадать.');
                }
            }
        }
    };

    const showErrors = () => {
        setCustomRules();

        fields.forEach(field => {
            const invalid = !field.validity.valid;
            field.classList.toggle('is-invalid', invalid);
            field.setAttribute('aria-invalid', String(invalid));
        });
    };

    let submitted = false;

    form.addEventListener('submit', event => {
        event.preventDefault();
        submitted = true;
        showErrors();

        const firstInvalid = fields.find(field => !field.validity.valid);
        if (firstInvalid) {
            firstInvalid.focus();
        }
    });

    form.addEventListener('input', () => {
        if (submitted) showErrors();
    });

    form.addEventListener('change', () => {
        if (submitted) showErrors();
    });
});

  function showForm(type) {
            document.querySelectorAll('.tabs button').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.form').forEach(f => f.classList.remove('active'));

            if (type === 'login') {
                document.querySelectorAll('.tabs button')[0].classList.add('active');
                document.getElementById('loginForm').classList.add('active');
            } else {
                document.querySelectorAll('.tabs button')[1].classList.add('active');
                document.getElementById('signupForm').classList.add('active');
            }
        }

        function validateEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', e => {
                e.preventDefault();
                let valid = true;

                form.querySelectorAll('.input-group').forEach(group => {
                    const input = group.querySelector('input');
                    const error = group.querySelector('.error');
                    error.style.display = 'none';

                    if (input.type === 'email' && !validateEmail(input.value)) {
                        error.style.display = 'block';
                        valid = false;
                    }

                    if (input.type === 'password' && input.value.length < 6) {
                        error.style.display = 'block';
                        valid = false;
                    }

                    if (input.type === 'text' && input.value === '') {
                        error.style.display = 'block';
                        valid = false;
                    }
                });

                if (!valid) {
                    form.classList.add('shake');
                    setTimeout(() => form.classList.remove('shake'), 400);
                } else {
                    form.classList.add('success');
                    setTimeout(() => form.classList.remove('success'), 800);
                    alert("Form Submitted Successfully 🎉");
                    form.reset();
                }
            });
        });
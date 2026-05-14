document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('appointment-form');
    const container = document.getElementById('appointments-container');

    let appointments = JSON.parse(localStorage.getItem('appointments')) || [];

    const saveAppointments = () => {
        localStorage.setItem('appointments', JSON.stringify(appointments));
    };

    const renderAppointments = () => {
        container.innerHTML = '';

        if (appointments.length === 0) {
            container.innerHTML = '<p class="text-center mt-4">Nenhum agendamento encontrado.</p>';
            return;
        }

        // Sort by date and then by time
        const sortedAppointments = [...appointments].sort((a, b) => {
            if (a.date !== b.date) {
                return a.date.localeCompare(b.date);
            }
            return a.time.localeCompare(b.time);
        });

        // Group by date
        const grouped = sortedAppointments.reduce((acc, curr) => {
            if (!acc[curr.date]) {
                acc[curr.date] = [];
            }
            acc[curr.date].push(curr);
            return acc;
        }, {});

        Object.keys(grouped).forEach(date => {
            const dateHeader = document.createElement('div');
            dateHeader.className = 'date-header';

            // Format date for display
            const [year, month, day] = date.split('-');
            const formattedDate = `${day}/${month}/${year}`;
            dateHeader.textContent = formattedDate;
            container.appendChild(dateHeader);

            grouped[date].forEach(app => {
                const item = document.createElement('div');
                item.className = 'appointment-item card mb-2 shadow-sm';
                item.innerHTML = `
                    <div class="card-body d-flex justify-content-between align-items-center">
                        <div>
                            <strong>${app.time}</strong> - ${app.description}
                        </div>
                        <button class="btn btn-danger btn-sm" onclick="deleteAppointment('${app.id}')">Excluir</button>
                    </div>
                `;
                container.appendChild(item);
            });
        });
    };

    window.deleteAppointment = (id) => {
        appointments = appointments.filter(app => app.id !== id);
        saveAppointments();
        renderAppointments();
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const newApp = {
            id: Date.now().toString(),
            description: document.getElementById('description').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value
        };

        appointments.push(newApp);
        saveAppointments();
        renderAppointments();
        form.reset();
    });

    renderAppointments();
});

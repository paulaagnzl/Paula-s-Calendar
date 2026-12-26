function updateCalendar() {
    const now = new Date();
    const day = now.getDate();
    const monthNames = ["january", "february", "march", "april", "may",
        "june", "july", "august", "september", "october", "november", "december"];
    
    const month = monthNames[now.getMonth()];

    document.getElementById('day').textContent = day;
    document.getElementById('month').textContent = month;

}

async function loadEvents(){
    try{
        const events = await window.api.fetchCalendar();

        const eventsContainer = document.getElementById('events');
        if (!eventsContainer) return;
        eventsContainer.innerHTML = '';

        if (!events || events.length === 0) {
            eventsContainer.innerHTML = '<p>No events found.</p>';
            return;
        }

        events.forEach(event => {
            const li = document.createElement('li');
            const start = event.start.dateTime || event.start.date;

            const timeString = event.start.dateTime 
            ? new Date(start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
            : 'All day';

            li.innerHTML = `<strong>${timeString}</strong> - ${event.summary}`;
            eventsContainer.appendChild(li);
        });
    } catch (error) {
        console.error('Error loading events:', error);
    }
}

updateCalendar();
loadEvents();
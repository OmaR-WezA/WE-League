const schedule = {
    1: [
        { match: ' 3/5 (1) vs 2/6 (1) ', date: new Date('2024-10-13') },
        { match: ' 3/3 (3) vs 2/4 (0) ', date: new Date('2024-10-14') },
        { match: ' 3/1 (1) vs 2/5 (0) ', date: new Date('2024-10-15') },
        { match: ' 3/4 (0) vs 2/1 (0) ', date: new Date('2024-10-16') }, //
        { match: ' TE  (3) vs 1/6 (1) ', date: new Date('2024-10-17') }, //
    ],
    2: [
        { match: ' 3/2 (2) vs 2/3 (0) ', date: new Date('2024-10-20') },
        { match: ' 2/2 (1) vs 1/2 (1) ', date: new Date('2024-10-21') },
        { match: ' 3/6 (7) vs 1/5 (0) ', date: new Date('2024-10-22') },
        { match: ' 2/1 (1) vs 1/4 (1) ', date: new Date('2024-10-23') }, //
        { match: ' 2/3 (5) vs 1/1 (0) ', date: new Date('2024-10-24') },
    ],
    3: [
        { match: ' 3/5 (0) vs 1/6 (1) ', date: new Date('2024-10-27') },
        { match: ' 3/3 (2) vs 1/2 (0) ', date: new Date('2024-10-28') },
        { match: ' 3/1 (0) vs 1/5 (2) ', date: new Date('2024-10-29') },
        { match: ' 3/4 (2) vs 1/3 (1) ', date: new Date('2024-10-30') },
        { match: ' TE  (3) vs 2/6 (1) ', date: new Date('2024-10-31') }, //
    ],
    4: [
        { match: ' 3/2 (1) vs 1/1 (1) ', date: new Date('2024-11-03') },
        { match: ' 2/2 (3) vs 2/4 (1) ', date: new Date('2024-11-04') },
        { match: ' 3/6 (2) vs 2/5 (0) ', date: new Date('2024-11-05') },
        { match: ' (2) Half 29-10 (1) ', date: new Date('2024-11-06') },
        { match: ' 2/1 (2) vs 1/3 (1) ', date: new Date('2024-11-07') },
    ],
    5: [
        { match: ' 3/1 (0) vs 3/6 (1) ', date: new Date('2024-11-10') },
        { match: ' 1/3 (2) vs 1/4 (1) ', date: new Date('2024-11-11') },
        { match: ' 3/3 (4) vs 2/2 (0) ', date: new Date('2024-11-12') },
        { match: ' 3/4 (2) vs 1/4 (1) ', date: new Date('2024-11-13') },
        { match: ' 3/5 (2) vs  TE (2) ', date: new Date('2024-11-14') },
    ],
    6: [
        { match: ' 2/4 (0) vs 1/2 (2) ', date: new Date('2024-11-17') },
        { match: ' 2/5 (2) vs 1/5 (1) ', date: new Date('2024-11-18') },
        { match: ' 2/6 (4) vs 1/6 (1) ', date: new Date('2024-11-19') },
        { match: '  Empty Day ', date: new Date('2024-11-20') },
        { match: '  Empty Day ', date: new Date('2024-11-21') },
    ],
    '7 - QuaterFinal': [
        { match: '  3/4 (2) vs 2/2 (1) ', date: new Date('2024-11-24') },
        { match: '  3/3 (p-3) vs 2/3 (p-1)', date: new Date('2024-11-25') },
        { match: '  3/6 (4) vs 3/2 (0) ', date: new Date('2024-11-26') },
        { match: '  TE  (3) vs 2/6 (1) ', date: new Date('2024-11-27') },
        { match: '  Empty Match', date: new Date('2024-11-28') },
    ],
    '8 - Final': [
        { match: '  3/4 (3) vs 3/6 (0)', date: new Date('2024-12-01') },
        { match: '  Empty Day', date: new Date('2024-12-02') },
        { match: '  TE (0) vs 3/3 (4) ', date: new Date('2024-12-03') },
        { match: '  3/6 vs TE ', date: new Date('2024-12-17') },
        { match: '  3/4 (4) vs 3/3 (2)', date: new Date('2024-12-10') },
    ],
};

function formatDate(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    return `${day}/${month}`;
}

function generateSchedule() {
    const weekScheduleElement = document.getElementById('week-schedule');

    Object.keys(schedule).forEach((week, index) => {
        const weekDiv = document.createElement('div');
        weekDiv.className = 'week';
        weekDiv.id = `group-${index + 1}`; // Assign ID in the format group-1, group-2, etc.
        weekDiv.innerHTML = `<div class="week-title">Week ${week}</div>`;

        schedule[week].forEach(match => {
            const matchDiv = document.createElement('div');
            matchDiv.className = 'match-item';

            const today = new Date();
            if (match.date.toDateString() === today.toDateString()) {
                matchDiv.classList.add('today');
            }

            matchDiv.innerHTML = `
    <div class="match-date">${formatDate(match.date)}</div>
    <div class="team-names">${match.match}</div>
    `;
            weekDiv.appendChild(matchDiv);
        });

        weekScheduleElement.appendChild(weekDiv);
    });
}


generateSchedule();

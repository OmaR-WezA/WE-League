document.addEventListener('DOMContentLoaded', () => {
    function updateGoalDifferences(groupId) {
        const rows = document.querySelectorAll(`#${groupId} tbody tr`);
        rows.forEach(row => {
            const score = parseInt(row.cells[2].textContent) || 0;
            const concededGoal = parseInt(row.cells[3].textContent) || 0;
            const goalDifference = score - concededGoal;
            row.querySelector('.goal-difference').textContent = goalDifference;
        });
    }

    function sortTeams(groupId) {
        const tableBody = document.querySelector(`#${groupId} tbody`);
        const rows = Array.from(tableBody.rows);

        // Sort by points, then goal difference, then goals scored
        rows.sort((a, b) => {
            const pointsA = parseInt(a.cells[5].textContent) || 0;
            const pointsB = parseInt(b.cells[5].textContent) || 0;
            const goalDifferenceA = parseInt(a.querySelector('.goal-difference').textContent) || 0;
            const goalDifferenceB = parseInt(b.querySelector('.goal-difference').textContent) || 0;
            const goalsScoredA = parseInt(a.cells[2].textContent) || 0;
            const goalsScoredB = parseInt(b.cells[2].textContent) || 0;

            // First sort by points
            if (pointsA !== pointsB) {
                return pointsB - pointsA; // Descending order
            }
            // Then sort by goal difference
            if (goalDifferenceA !== goalDifferenceB) {
                return goalDifferenceB - goalDifferenceA; // Descending order
            }
            // Finally sort by goals scored
            return goalsScoredB - goalsScoredA; // Descending order
        });

        // Append sorted rows back to the table body
        rows.forEach(row => tableBody.appendChild(row));
    }

    function highlightQualifiedTeams() {
        const groups = ['groupA', 'groupB', 'groupC', 'groupD', 'groupE'];
        const secondPlaceTeams = [];

        groups.forEach(groupId => {
            const groupTable = document.querySelector(`#${groupId} tbody`);
            const rows = Array.from(groupTable.rows);

            rows.forEach(row => {
                row.classList.remove('first-place', 'best-second-place'); // إزالة الكلاسات القديمة
            });

            // إضافة الكلاس للفريق المتصدر
            if (rows.length > 0) {
                rows[0].classList.add('first-place');
            }

            // إذا لم تكن المجموعة هي E، احفظ الفريق في المركز الثاني
            if (groupId !== 'groupE' && rows.length > 1) {
                secondPlaceTeams.push({
                    team: rows[1].querySelector('.team-name').textContent,
                    points: parseInt(rows[1].cells[5].textContent),
                    goalDifference: parseInt(rows[1].cells[4].textContent),
                    goalsScored: parseInt(rows[1].cells[2].textContent),
                    rowElement: rows[1]
                });
            }
        });

        // فرز الفرق في المركز الثاني
        secondPlaceTeams.sort((a, b) => {
            if (a.points !== b.points) {
                return b.points - a.points;
            }
            if (a.goalDifference !== b.goalDifference) {
                return b.goalDifference - a.goalDifference;
            }
            return b.goalsScored - a.goalsScored;
        });

        // تمييز أفضل 3 فرق في المركز الثاني
        for (let i = 0; i < Math.min(3, secondPlaceTeams.length); i++) {
            secondPlaceTeams[i].rowElement.classList.add('best-second-place');
        }
    }


    function updateAllGroups() {
        const groups = ['groupA', 'groupB', 'groupC', 'groupD', 'groupE'];
        groups.forEach(groupId => {
            updateGoalDifferences(groupId);
            sortTeams(groupId);
        });
        highlightQualifiedTeams(); // استدعاء الدالة بعد الترتيب
    }

    updateAllGroups();
});
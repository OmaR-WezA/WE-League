document.addEventListener('DOMContentLoaded', function () {
    const teamInput = document.getElementById('teamInput');
    const addTeamBtn = document.getElementById('addTeamBtn');
    const clearTeamsBtn = document.getElementById('clearTeamsBtn');
    const groups = [[], [], [], [], []]; // مصفوفة لتمثيل المجموعات A - E

    // تحميل الفرق المحفوظة من localStorage
    loadTeams();

    addTeamBtn.addEventListener('click', function () {
        const teamName = teamInput.value.trim();
        if (teamName && !isTeamInAnyGroup(teamName)) {
            const groupIndex = getFairRandomGroupIndex();
            if (groupIndex === -1) return;

            groups[groupIndex].push(teamName);
            addTeamToGroupUI(groupIndex, teamName);
            saveTeams();

            teamInput.value = '';
        } else if (isTeamInAnyGroup(teamName)) {
            Swal.fire({
                title: 'Alert!',
                text: `${teamName} Team is already been added`,
                icon: 'warning',
                confirmButtonText: 'Ok'
            });
        } else {
            Swal.fire({
                title: 'Wrong!',
                text: 'Add Team Name',
                icon: 'error',
                confirmButtonText: 'Ok'
            });
        }
    });

    clearTeamsBtn.addEventListener('click', function () {
        Swal.fire({
            title: 'Alert!',
            text: 'Do you want to delete all teams?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, Delete',
            cancelButtonText: 'No, Keep it'
        }).then((result) => {
            if (result.isConfirmed) {
                clearAllTeams();
                Swal.fire(
                    'Deleted!',
                    'This process is done',
                    'success'
                );
            }
        });
    });



    function loadTeams() {
        const storedData = localStorage.getItem('teams');
        if (storedData) {
            const savedGroups = JSON.parse(storedData);
            savedGroups.forEach((group, index) => {
                group.forEach(team => {
                    groups[index].push(team);
                    addTeamToGroupUI(index, team);
                });
            });
        }
    }

    function saveTeams() {
        localStorage.setItem('teams', JSON.stringify(groups));
    }

    function clearAllTeams() {
        groups.forEach(group => group.length = 0); // مسح جميع المجموعات
        const groupUls = document.querySelectorAll('.group ul');
        groupUls.forEach(ul => ul.innerHTML = ''); // مسح واجهة المجموعات
        localStorage.removeItem('teams'); // مسح البيانات من localStorage
    }

    function isTeamInAnyGroup(teamName) {
        return groups.some(group => group.includes(teamName));
    }

    function getFairRandomGroupIndex() {
        const groupCounts = groups.map(group => group.length);
        const eligibleGroups = [];

        for (let i = 0; i < groupCounts.length; i++) {
            if (groupCounts[i] < (i === 4 ? 3 : 4)) {
                eligibleGroups.push(i);
            }
        }

        if (eligibleGroups.length === 0) {
            Swal.fire({
                title: 'Alert!',
                text: 'All groups are completed',
                icon: 'info',
                confirmButtonText: 'Ok'
            });
            return -1;
        }

        const minGroupCount = Math.min(...eligibleGroups.map(index => groupCounts[index]));
        const balancedGroups = eligibleGroups.filter(index => groupCounts[index] === minGroupCount);

        return balancedGroups[Math.floor(Math.random() * balancedGroups.length)];
    }

    function addTeamToGroupUI(groupIndex, teamName) {
        const groupUl = document.getElementById(`group${String.fromCharCode(65 + groupIndex)}`).querySelector('ul');
        const groupListItem = document.createElement('li');
        groupListItem.textContent = teamName;
        groupListItem.classList.add('animate__animated', 'animate__fadeIn');
        groupUl.appendChild(groupListItem);
    }
});
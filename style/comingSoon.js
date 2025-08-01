var launchDate = new Date("October 6, 2024 22:00:00").getTime();

var counttdownInterval = setInterval(function () {
    var now = new Date().getTime();
    var timeLeft = launchDate - now;

    var days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    var hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    document.getElementById("counttdown").innerHTML =
        days + " Days " + hours + " Hours " + '<br>' + minutes + " Minutes " + seconds + " Seconds ";

    var totalSeconds = (launchDate - new Date("October 5, 2024 00:00:00").getTime()) / 1000;
    var elapsedSeconds = totalSeconds - timeLeft / 1000;
    var progressPercent = (elapsedSeconds / totalSeconds) * 100;
    document.getElementById("progress-bar").style.width = progressPercent + "%";

    if (timeLeft < 0) {
        clearInterval(counttdownInterval);
        document.getElementById("counttdown").innerHTML = "We have launched!";
        document.getElementById("progress-bar").style.width = "100%";

        document.querySelector('.containeeeer').remove();
        document.querySelector('.main').style.display = 'block';
    }
}, 1000);

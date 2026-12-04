var video;

window.addEventListener("load", function() {
    console.log("Good job opening the window");

    video = document.querySelector("#player1");
    video.autoplay = false;
    video.loop = false;
    video.volume = 1;
    document.querySelector("#volume").innerHTML = video.volume * 100 + "%";

    document.querySelector("#play").addEventListener("click", function() {
        console.log("Play Video");
        video.play();
        document.querySelector("#volume").innerHTML = video.volume * 100 + "%";
    });

    document.querySelector("#pause").addEventListener("click", function() {
        console.log("Pause Video");
        video.pause();
    });

    document.querySelector("#slower").addEventListener("click", function() {
        video.playbackRate *= 0.9;
        console.log("Speed is " + video.playbackRate);
    });

    document.querySelector("#faster").addEventListener("click", function() {
        video.playbackRate /= 0.9;
        console.log("Speed is " + video.playbackRate);
    });

    document.querySelector("#skip").addEventListener("click", function() {
        if (video.currentTime + 10 < video.duration) {
            video.currentTime += 10;
        } else {
            video.currentTime = 0;
        }
        console.log("Current location is " + video.currentTime);
    });

    document.querySelector("#mute").addEventListener("click", function() {
        if (video.muted) {
            video.muted = false;
            this.innerHTML = "Mute";
        } else {
            video.muted = true;
            this.innerHTML = "Unmute";
        }
    });

    document.querySelector("#slider").addEventListener("input", function(e) {
        video.volume = e.target.value / 100;
        document.querySelector("#volume").innerHTML = video.volume * 100 + "%";
    });

    document.querySelector("#vintage").addEventListener("click", function() {
        video.classList.add("oldSchool");
    });

    document.querySelector("#orig").addEventListener("click", function() {
        video.classList.remove("oldSchool");
    });
});

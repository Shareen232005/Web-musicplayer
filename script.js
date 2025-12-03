// Songs Playlist
let songs = [
    {
        title: "Cheri Cheri Lady",
        artist: "Modern Talking",
        src: "Songs/songs1.mp3",
        duration: "3:45"
    },
    {
        title: "Die with a Smile",
        artist: "Lady Gaga,Bruno Mars",
        src: "Songs/songs2.mp3",
        duration: "4:11"
    },
    {
        title: "Unstoppable",
        artist: "Sia",
        src: "Songs/songs3.mp3",
        duration: "3:37"
    }
];

let audio = new Audio();
let currentSong = 0;

// Load playlist into UI
const playlist = document.getElementById("playlist");
songs.forEach((song, index) => {
    let li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist} (${song.duration})`;
    li.onclick = () => loadSong(index);
    playlist.appendChild(li);
});

// Load & play selected song
function loadSong(index) {
    currentSong = index;
    audio.src = songs[index].src;
    audio.play();
    updatePlaylistUI();
}

// Highlight active song
function updatePlaylistUI() {
    let items = playlist.getElementsByTagName("li");
    for (let i = 0; i < items.length; i++) {
        items[i].classList.remove("active");
    }
    items[currentSong].classList.add("active");
}

// Play / Pause button
document.getElementById("play").onclick = () => {
    if (audio.paused) audio.play();
    else audio.pause();
};

// Next Song
document.getElementById("next").onclick = () => {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
};

// Previous Song
document.getElementById("prev").onclick = () => {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
};

// Progress bar update
const progress = document.getElementById("progress");
audio.ontimeupdate = () => {
    if (audio.duration)
        progress.value = (audio.currentTime / audio.duration) * 100;
};

// Change song time manually
progress.oninput = () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
};

// Volume control
document.getElementById("volume").oninput = (e) => {
    audio.volume = e.target.value;
};

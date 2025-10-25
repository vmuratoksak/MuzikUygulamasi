document.addEventListener("DOMContentLoaded", function () {
  const audio = document.getElementById("audio-player");
  const playButton = document.querySelector(".fa-play, .fa-pause");
  const backwardButton = document.querySelector(".fa-backward");
  const forwardButton = document.querySelector(".fa-forward");
  const range = document.querySelector(".music-range");
  const currentTimeEl = document.getElementById("current-time");
  const totalTimeEl = document.getElementById("total-time");
  const themeToggle = document.getElementById("theme-toggle");
  const musicTitle = document.getElementById("music-title");

  const repeatBtn = document.getElementById("repeat-btn");
  const shuffleBtn = document.getElementById("shuffle-btn");
  const playlistEl = document.getElementById("playlist");

  const volDownBtn = document.getElementById("vol-down");
  const volUpBtn = document.getElementById("vol-up");
  const volumeSlider = document.getElementById("volume-slider");
  const muteToggleBtn = document.getElementById("mute-toggle");
  const muteIcon = muteToggleBtn.querySelector("i");

  let isPlaying = false;
  let darkMode = false;
  let repeatMode = false;
  let shuffleMode = false;
  let previousVolume = 1;

  const playlist = [
    { name: "Bekleyenim (Akustik)", file: "/media/music1.mp3" },
    { name: "Ayri Gitme", file: "/media/music2.mp3" },
    { name: "Sana Guvenmiyorum", file: "/media/music3.mp3" }
  ];

  let currentTrack = 0;

  function loadTrack(index) {
    currentTrack = index;
    const track = playlist[index];
    audio.src = track.file;
    musicTitle.textContent = track.name;
    highlightActiveTrack();
    if (isPlaying) {
      audio.play();
    }
  }

  playButton.addEventListener("click", function () {
    if (!isPlaying) {
      audio.play();
      isPlaying = true;
      playButton.classList.remove("fa-play");
      playButton.classList.add("fa-pause");
    } else {
      audio.pause();
      isPlaying = false;
      playButton.classList.remove("fa-pause");
      playButton.classList.add("fa-play");
    }
  });

  backwardButton.addEventListener("click", function () {
    currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
    loadTrack(currentTrack);
  });

  forwardButton.addEventListener("click", function () {
    nextTrack();
  });

  audio.addEventListener("timeupdate", function () {
    if (!isNaN(audio.duration)) {
      range.value = (audio.currentTime / audio.duration) * 100 || 0;
      currentTimeEl.textContent = formatTime(audio.currentTime);
      totalTimeEl.textContent = formatTime(audio.duration);
    }
  });

  range.addEventListener("input", function () {
    const seekTime = (range.value / 100) * audio.duration;
    audio.currentTime = seekTime;
  });

  audio.addEventListener("ended", function () {
    if (repeatMode) {
      audio.currentTime = 0;
      audio.play();
    } else {
      nextTrack();
    }
  });

  repeatBtn.addEventListener("click", function () {
    repeatMode = !repeatMode;
    repeatBtn.classList.toggle("active", repeatMode);
  });

  shuffleBtn.addEventListener("click", function () {
    shuffleMode = !shuffleMode;
    shuffleBtn.classList.toggle("active", shuffleMode);
  });

  function nextTrack() {
    if (shuffleMode) {
      let next;
      do {
        next = Math.floor(Math.random() * playlist.length);
      } while (next === currentTrack);
      loadTrack(next);
    } else {
      currentTrack = (currentTrack + 1) % playlist.length;
      loadTrack(currentTrack);
    }
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function highlightActiveTrack() {
    const allItems = playlistEl.querySelectorAll("li");
    allItems.forEach((li, i) => {
      li.classList.toggle("active", i === currentTrack);
    });
  }

  function renderPlaylist() {
    playlistEl.innerHTML = "";
    playlist.forEach((track, index) => {
      const li = document.createElement("li");
      li.textContent = track.name;
      li.addEventListener("click", () => {
        loadTrack(index);
        audio.play();
        isPlaying = true;
        playButton.classList.remove("fa-play");
        playButton.classList.add("fa-pause");
      });
      playlistEl.appendChild(li);
    });
    highlightActiveTrack();
  }

  // 🎚 Ses Kontrol
  volDownBtn.addEventListener("click", function () {
    audio.volume = Math.max(0, audio.volume - 0.1);
    volumeSlider.value = audio.volume.toFixed(2);
    updateVolumeIcon();
  });

  volUpBtn.addEventListener("click", function () {
    audio.volume = Math.min(1, audio.volume + 0.1);
    volumeSlider.value = audio.volume.toFixed(2);
    updateVolumeIcon();
  });

  volumeSlider.addEventListener("input", function () {
    audio.volume = parseFloat(volumeSlider.value);
    updateVolumeIcon();
  });

  muteToggleBtn.addEventListener("click", function () {
    if (audio.volume > 0) {
      previousVolume = audio.volume;
      audio.volume = 0;
      volumeSlider.value = 0;
    } else {
      audio.volume = previousVolume || 1;
      volumeSlider.value = audio.volume.toFixed(2);
    }
    updateVolumeIcon();
  });

  function updateVolumeIcon() {
    if (audio.volume === 0) {
      muteIcon.classList.remove("fa-volume-high");
      muteIcon.classList.add("fa-volume-xmark");
    } else {
      muteIcon.classList.remove("fa-volume-xmark");
      muteIcon.classList.add("fa-volume-high");
    }
  }

  themeToggle.addEventListener("click", function () {
    darkMode = !darkMode;
    document.body.classList.toggle("dark", darkMode);
    const icon = themeToggle.querySelector("i");
    icon.classList.toggle("fa-moon", !darkMode);
    icon.classList.toggle("fa-sun", darkMode);
  });

  // Başlangıç
  renderPlaylist();
  loadTrack(currentTrack);
});

console.log("Lets write Javascript.");
let currentsong = new Audio();
let songs;

//seconds to minutes format function
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  const formattedSeconds =
    remainingSeconds < 10 ? "0" + remainingSeconds : remainingSeconds;
  return minutes + ":" + formattedSeconds;
}

async function getsongs() {
  let a = await fetch("http://127.0.0.1:3000/songs/");
  let response = await a.text();
  let div = document.createElement("div");
  div.innerHTML = response;
  let as = div.getElementsByTagName("a");
  let songs = [];
  for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if (element.href.endsWith(".mp3")) {
      songs.push(element.href.split("%5Csongs%5C")[1]);
    }
  }
  return songs;
}
const playmusic = (track, pause = false) => {
  currentsong.src = "/songs/" + track;
  if (!pause) {
    currentsong.play();
    play.src = "img/pause.svg";
  }
  play.classList.add("invert");
  let cleanName = track
    .replaceAll("%20", " ")
    .replaceAll(".mp3", "")
    .replaceAll("(MP3_160K)", "")
    .replaceAll("%E2%", "");
  document.querySelector(".song-info").innerHTML = cleanName;
  document.querySelector(".song-info").title = cleanName;
  document.querySelector(".song-duration").innerHTML = "00:00 / 00:00";
};
async function main() {
  //getting lists of songs
  songs = await getsongs();
  playmusic(songs[0], true);
  //show all songs in the playlist
  let songUL = document
    .querySelector(".songlists")
    .getElementsByTagName("ul")[0];
  for (const song of songs) {
    songUL.innerHTML =
      songUL.innerHTML +
      `<li> 
              <div class="playlists">
              <img class="invert" src="img/music.svg" alt="music Photo">
              <div class="info">
                <div>${song.replaceAll("%20", " ")}</div>
                <div>Mayur</div>
              </div>
              <div class="play-now">
                <span>Play Now</span>
                <img class="invert" src="img/play.svg" alt="Play Now">
              </div>
              </div>
            
     </li>`;
  }
  //playing first songs
  // var audio = new Audio(songs[0]);
  // audio.play();

  //Attach event listeners to all songs
  Array.from(
    document.querySelector(".songlists").getElementsByTagName("li"),
  ).forEach((e) => {
    e.addEventListener("click", (element) => {
      playmusic(e.querySelector(".info").firstElementChild.innerHTML.trim());
    });
  });

  //Attaching event listeners to song buttons - previous, play, next
  play.addEventListener("click", () => {
    if (currentsong.paused) {
      currentsong.play();
      play.src = "img/pause.svg";
    } else {
      currentsong.pause();
      play.src = "img/play.svg";
    }
  });

  //listen to timeupdate event
  currentsong.addEventListener("timeupdate", () => {
    document.querySelector(".song-duration").innerHTML =
      `${formatTime(currentsong.currentTime)} / 
                                                          ${formatTime(currentsong.duration)}`;
    document.querySelector(".circle").style.left =
      (currentsong.currentTime / currentsong.duration) * 100 + "%";
  });

  //add a event listener to seekbar
  document.querySelector(".seek-bar").addEventListener("click", (e) => {
    let Percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    document.querySelector(".circle").style.left = Percent + "%";
    currentsong.currentTime = (currentsong.duration * Percent) / 100;
  });

  //add event listener to hamburger menu
  document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".left").style.left = "0";
  });

  //add event listener to hamburger menu for closing
  document.querySelector(".close").addEventListener("click", () => {
    document.querySelector(".left").style.left = "-137%";
  });

  //Add eventlistener to previous
  previous.addEventListener("click", () => {
    let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0]);
    playmusic(songs[(index - 1) % songs.length]);
  });

  //Add eventlistener to next
  next.addEventListener("click", () => {
    let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0]);
    playmusic(songs[(index + 1) % songs.length]);
  });

  //add event listener to volume slider
  document
    .querySelector(".volume .range input")
    .addEventListener("input", (e) => {
      const volumevalue = parseInt(e.target.value);
      currentsong.volume = volumevalue / 100;
      if (volumevalue > 0) {
        document.querySelector(".volume>img").src = document.querySelector(".volume>img").src.replace("mute.svg", "volume.svg");
      }else{
        document.querySelector(".volume>img").src = document.querySelector(".volume>img").src.replace("volume.svg", "mute.svg");
      }
    });

  //add event listener to mute the track
  (document.querySelector(".volume>img").
    addEventListener("click", (e) => {
      if (e.target.src.includes("volume.svg")) {
        e.target.src = e.target.src.replace("volume.svg", "mute.svg");
        currentsong.volume = 0;
        document
          .querySelector(".range")
          .getElementsByTagName("input")[0].value = 0;
      } else {
        e.target.src = e.target.src.replace("mute.svg", "volume.svg");
        currentsong.volume = 0.1;
        document
          .querySelector(".range")
          .getElementsByTagName("input")[0].value = 10;
      }
    }));
}

main();

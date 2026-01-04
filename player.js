// add tracks here
const tracklist = [
];



function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function checkIndex(index) {
  if ((index + 1) === tracklist.length) {
    return 0
  }
  else {
    return index += 1
  }
}


function showTrackInfo(index) {
  document.getElementById("trackInfo").innerHTML = tracklist[index]
}


let index = getRandomInt(tracklist.length)



let audioPlayer = document.getElementById("audioPlayer");

audioPlayer.src = `tracks/${tracklist[index]}`;
showTrackInfo(index);


audioPlayer.onended = (event) => {

    index = checkIndex(index);
    audioPlayer.src = `tracks/${tracklist[index]}`;
    audioPlayer.play;
    showTrackInfo(index);

}


let playButton = document.getElementById("playButton");
playButton.onclick = (event) => {
  console.log(audioPlayer.muted);
  if (audioPlayer.muted) {
  audioPlayer.muted = false;
  playButton.innerHTML = "&#9616;&#9616;"
  }  
  else {
  audioPlayer.muted = true;
  playButton.innerHTML = "&#9658;"
  }
}

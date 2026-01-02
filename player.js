// add tracks here
const tracklist = [
"Human Mesh Dance - Floating Point.mp3",
"Vector Trancer - Apex Arcanist 0.3.mp3",
"Mioclono - Blue Skies.mp3",
"Tony Price - TEMPEST.mp3",
"DJ Python - ooophi.mp3",
"LAZ - Young blood boiling.mp3",
"Various Artists - Donato Dozzy - Sisterhood.mp3",
"Stereolab - Metronomic Underground.mp3",
"Karen Wilems - Dragon Dance.mp3",
"World's Museum - Death on the Pub Crawl.mp3",
"The Sons of Silence - Super Dream Cluster.mp3",
"ISOR29 - Banshiki.mp3",
"jp - lite blue light (feat neal m).mp3",
"Philipp Bückle & Martijn Pieck - Grains.mp3",
"Officer John - Stay.mp3",
"pretty sneaky - track 1.mp3",
"OK EG - Spirit.mp3",
"Fernando Falcão - Amanhecer Tabajara (À Alceu Valença).mp3",
"drames rurals - IDRAMA - b. metal letal.mp3",
"Lawrence le Doux & Roger 3000 - Crème.mp3",
"nueen - The Non-now.mp3",
"Beats Unlimited - Human Music (Rhythm Trax).mp3",
"Holy Tongue - Joachim.mp3",
"Le Frit - Crabification Bay.mp3",
"R.i.O. Label - Airaboi - Resilience Transmissions.mp3",
"Brenda Ray - Dancing Thru' The Night.mp3",
"drames rurals - IIIDRAMA - a. ombres.mp3",
"Valentino Mora - Glass.mp3",
"Cristov - A4 - Smart Telekinese.mp3",
"Nihiloxica - Trip Chug.mp3",
"Carla dal Forno - Stay Awake.mp3",
"Taro, Flørist, Slacker, Pugilist - B2 Pugilist - Symbiosis.mp3",
"Inturist, Vanya-Ivan Kazukov - Des sacs.mp3",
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

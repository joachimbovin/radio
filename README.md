# Simple website to simulate radio experience. 

## About 

This page simulates a radio stream with a fixed playlist. Playlist starts at random track and continues through the list until it reaches the final track of the list, then it starts again. 

## How can I create a playlist? 

- All audio files should be added in the `tracks` folder. 
- A list of the tracks can be generated programatically with `tracklist.py` and can be found in `tracklist.txt`.
- The resulting list should be pasted into `player.js` as a JavaScript list. Example:
```JS

const tracklist = [
"artist - track1",
"artist - track2", 
"artist - track3",
];

```
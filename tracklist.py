import glob

tracklist = glob.glob("tracks/*")

tracklist = [tracklist[i][7:] for i in range(len(tracklist))]

with open("tracklist.txt", "w") as f:
    for track in tracklist:
        f.write(f"\"{track}\",\n")
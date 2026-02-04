let recordedSequence = [];
let recordingsList = [];  // List of all recordings
let currentAudios = [];
let recording = false;
let startTime = 0;

function toggleRecording() {
    const recordButton = document.getElementById('recordButton');
    const recordIcon = document.getElementById('recordIcon');
    
    if (recording) {
        // Stop recording
        recording = false;
        recordButton.classList.remove('red'); // Change button back to green
        recordIcon.textContent = '▶'; // Play arrow
        console.log("Recording stopped:", recordedSequence);
        
        // Save the recording to the recordingsList
        recordingsList.push([...recordedSequence]); // Store a copy of the current sequence
        updateRecordingDropdown(); // Update the dropdown to show the new recording
    } else {
        // Start recording
        recording = true;
        startTime = Date.now(); // Capture the start time
        recordedSequence = []; // Reset sequence
        recordButton.classList.add('red'); // Change button to red
        recordIcon.textContent = '■'; // Stop square
        console.log("Recording started...");
    }
}

function playSound(soundFile, button) {
    var audio = new Audio(soundFile);
    audio.play();

    currentAudios.push(audio);

    if (recording) {
        let currentTime = Date.now();
        let elapsedTime = currentTime - startTime;

        recordedSequence.push({
            sound: soundFile,
            time: elapsedTime
        });
    }

    button.classList.add("playing");
    setTimeout(() => button.classList.remove("playing"), 200);
}

function playRecording() {
    const selectedRecordingIndex = document.getElementById('recordingSelect').value;
    const playButton = document.querySelector('.play-recording');

    if (selectedRecordingIndex === "") {
        console.log("No recording selected!");
        return;
    }

    // Add the animation class to the button
    playButton.classList.add('clicked');

    // Remove the animation class after the animation duration
    setTimeout(() => {
        playButton.classList.remove('clicked');
    }, 200); 

    const selectedRecording = recordingsList[selectedRecordingIndex];
    selectedRecording.forEach(note => {
        setTimeout(() => {
            let button = document.querySelector(`[data-sound="${note.sound}"]`);
            if (button) {
                button.click();
            }
        }, note.time);
    });
}


function updateRecordingDropdown() {
    const recordingSelect = document.getElementById('recordingSelect');
    recordingSelect.innerHTML = '<option value="">Select Recording</option>';  // Clear existing options

    // Disable the "Select Recording" option if we have recordings
    const firstOption = recordingSelect.querySelector('option[value=""]');
    if (recordingsList.length > 0) {
        firstOption.disabled = true;  // Disable it if we have recordings
    } else {
        firstOption.disabled = false;  // Enable it if there are no recordings
    }

    recordingsList.forEach((recording, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = `Recording ${index + 1}`;
        recordingSelect.appendChild(option);
    });
}


function stopAllMusic() {
    currentAudios.forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
    });
    currentAudios = [];
    console.log("All music stopped");
}

window.onload = loadRecording;

import React, { useState } from 'react';

const AudioRecorder = () => {
  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);

  const startRecording = () => {
    setRecording(true);
    startMediaRecorder();
  };

  const stopRecording = () => {
    setRecording(false);
    stopMediaRecorder();
  };

  let mediaRecorder = null;

  const startMediaRecorder = () => {
    console.log('startMediaRecorder called');
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        console.log('getUserMedia success', stream);
        mediaRecorder = new MediaRecorder(stream);
        console.log('mediaRecorder created');
        console.log('stream:', stream);
        mediaRecorder.start();
        console.log('mediaRecorder started');
        mediaRecorder.addEventListener('start', () => {
          console.log('mediaRecorder start event');
        });
        mediaRecorder.addEventListener('error', (event) => {
          console.error('mediaRecorder error:', event.error);
        });

        mediaRecorder.addEventListener("dataavailable", event => {
          setAudioBlob(event.data);
          console.log('audioBlob set inside dataavailable event:', event.data);
        });
      })
      .catch(error => {
        console.error('getUserMedia error:', error);
      });
  };

  const stopMediaRecorder = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      console.log('audioBlob set:', audioBlob);
    }
  };

  return (
    <div>
      <button onClick={startRecording} disabled={recording}>
        Start Recording
      </button>
      <button onClick={stopRecording} disabled={!recording}>
        Stop Recording
      </button>
      {audioBlob && (
        <audio controls src={URL.createObjectURL(audioBlob)} />
      )}
    </div>
  );
};

export default AudioRecorder;

import os
from flask import Flask, render_template, request


import speech_recognition as sr
from transformers import pipeline

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

classifier = pipeline("text-classification", model="unitary/toxic-bert")

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/upload", methods=["POST"])
def upload_file():
    try:
        file = request.files["file"]

        if file.filename == "":
            return "No file selected"

        file_path = os.path.join(UPLOAD_FOLDER, file.filename)
        file.save(file_path)

        filename = file.filename.lower()

        # ---------------- VIDEO ----------------
        if filename.endswith((".mp4", ".avi", ".mov", ".mkv")):
            video = VideoFileClip(file_path)

            if video.audio is None:
                return "No audio found in video"

            audio_path = os.path.join(UPLOAD_FOLDER, "audio.wav")
            video.audio.write_audiofile(audio_path, fps=44100)
            video.close()

        # ---------------- AUDIO ----------------
        elif filename.endswith((".wav", ".mp3", ".ogg")):
            audio_path = file_path
        else:
            return "Unsupported format"

        # -------- Speech to Text --------
        recognizer = sr.Recognizer()
        with sr.AudioFile(audio_path) as source:
            audio_data = recognizer.record(source)

        text = recognizer.recognize_google(audio_data)

        # -------- Toxic Detection --------
        result = classifier(text)[0]
        label = result["label"]
        score = round(result["score"] * 100, 2)

        return render_template(
            "result.html",
            text=text,
            label=label,
            score=score
        )

    except Exception as e:
        return f"Error: {str(e)}"


if __name__ == "__main__":
    app.run(debug=True)
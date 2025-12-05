
 📘 **Transcribly — Speech-to-Text Notepad**

Transcribly is a lightweight browser-based **speech-to-text notepad** that converts your voice into text using the **Web SpeechRecognition API**.
Save your transcribed notes, delete the latest one, filter them by date, and keep everything even after refreshing — thanks to **Local Storage**.



## 🎤 Features

* **Real-time Speech-to-Text**
  Convert speech to text using the Web SpeechRecognition API.

* **Smart Microphone States**
  🔴 Stopped • 🟢 Recording • ⚪ Idle

* **Save Notes**
  Each saved note is stored as a dynamic card with date + message.

* **Persistent Notes (Local Storage)**
  Notes stay even after refreshing or reopening the browser.

* **Delete Latest Note**
  Removes the most recent note from both the UI and Local Storage.

* **Filter Notes by Date**
  Easily view notes made on a specific day.

* **Clean & Modern UI**
  Soft shadow effects, glassmorphism styling, and smooth interactions.

---

## 🛠️ Tech Stack

* **HTML5**
* **CSS3**
* **JavaScript (ES6)**
* **Web SpeechRecognition API**
* **LocalStorage API**

---

## 📂 Project Structure

```
|-- index.html
|-- style.css
|-- script.js
```

* `index.html` → App layout
* `style.css` → UI design and animations
* `script.js` → Speech recognition, note saving, filtering, and storage logic

---

## 🚀 How to Use

1. Click the **microphone icon**

   * 🔴 → Not recording
   * 🟢 → Actively recording
   * ⚪ → Idle

2. Speak to transcribe your voice into text.

3. Click **Save** to create a timestamped note.

4. Click **Delete** to remove the most recent note.

5. Click **Filter** to view notes from a specific date.

---

## 💾 Local Storage

Transcribly uses Local Storage to keep your notes safe.
Even if the user refreshes or closes the browser, notes will be restored automatically on next load.

---


## ✨ Future Improvements

* Export notes to PDF/Text
* Dark mode
* Voice commands (e.g., “save note”, “delete note”)
* Custom date picker for filtering

---

## 📝 License

This project is open-source and available under the **MIT License**.




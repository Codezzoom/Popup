# 🎉 Popup Modal UI

A simple and elegant **Popup Modal (Success Message UI)** built using **HTML, CSS, and JavaScript**.
It displays a confirmation message when the user clicks the submit button and hides it when clicking **OK**.

---

## 📸 Preview

![Popup Preview](assets/images/preview.png)
---

## 🚀 Features

- Smooth popup animation from top
- Toggle visibility using JavaScript
- Clean and centered UI design
- Custom success message with icon
- Reusable popup component

---

## 📁 Project Structure

```text
popup-ui/
│── index.html
│── style.css
│── script.js
│── assets/
│   └── images/
│       └── tick.png
```

---

## 🛠 Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript**
- **Google Fonts (Poppins)**
- **Font Awesome** _(linked but optional)_

---

## ⚙️ How It Works

### 1. Selecting Elements

JavaScript selects the main elements:

```js
const submit = document.querySelector(".submit");
const popupBox = document.querySelector(".popup-box");
const ok = document.querySelector(".ok");
```

- `.submit` → button to trigger popup
- `.popup-box` → modal container
- `.ok` → button to close popup

---

### 2. Toggle Function

The `run()` function controls visibility:

```js
function run() {
  popupBox.classList.toggle("dontShow");
  submit.classList.toggle("dontShow");
}
```

What it does:

- Shows popup when clicking **Submit**
- Hides popup when clicking **OK**
- Toggles visibility using a CSS class

---

### 3. Event Listeners

```js
submit.addEventListener("click", run);
ok.addEventListener("click", run);
```

- Clicking **Submit → show popup**
- Clicking **OK → hide popup**

---

### 4. Hide/Show Logic

```css
.dontShow {
  display: none;
}
```

This class is added/removed dynamically to control visibility.

---

### 5. Popup Animation

```css
@keyframes moveFromTop {
  from {
    transform: translate(0px, -400px);
  }
  to {
    transform: translate(0px, 0px);
  }
}
```

- Popup slides down from the top
- Adds smooth entry effect

---

## 🎨 UI Highlights

### Popup Box

```css
.popup-box {
  background-color: #fff;
  border-radius: 0.6rem;
  animation: moveFromTop 1s ease;
}
```

---

### Success Icon

```css
.tick-img {
  position: absolute;
  top: -4rem;
}
```

- Displays a success tick image above the popup

---

### Buttons

- **Submit Button** → triggers popup
- **OK Button** → closes popup

---

## ▶️ How to Run

1. Download or clone the project
2. Ensure image exists at:

   ```
   assets/images/tick.png
   ```

3. Open `index.html` in your browser
4. Click **Submit** to see the popup 🎉

---

## 🔮 Future Improvements

- Add overlay background (blur/dim effect)
- Add close (X) button
- Add multiple popup types (success, error, warning)
- Add form validation before showing popup
- Make it reusable as a component

---

## 📄 License

Free to use for learning and personal projects.

---

## 🙌 Author

Github: https://www.google.com

---

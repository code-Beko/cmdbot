import pytesseract
import mss
import numpy as np
import cv2
import time
import pyautogui

while True:
    with mss.mss() as sct:
        screenshot = sct.grab(sct.monitors[1])
        img = np.array(screenshot)

        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

        data = pytesseract.image_to_data(gray, output_type=pytesseract.Output.DICT)

        for i, text in enumerate(data["text"]):
            if text.strip() == "48":
                x = data["left"][i]
                y = data["top"][i]
                w = data["width"][i]
                h = data["height"][i]

                click_x = x + w // 2
                click_y = y + h // 2

                print("🔥 48 BULUNDU - TIKLANIYOR")

                pyautogui.click(click_x, click_y)
                time.sleep(5)

    time.sleep(2)
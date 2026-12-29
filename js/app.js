
"use strict";

const deviceStatus = document.getElementById("deviceStatus");
const firmwareVersion = document.getElementById("firmwareVersion");
const startButton = document.getElementById("startButton");

const AmosonyHost = {
  engineReady: false,

  detectFirmware() {
    const userAgent = navigator.userAgent;
    const match = userAgent.match(/PlayStation 4 ([0-9.]+)/i);

    if (match) {
      firmwareVersion.textContent = match[1];
      deviceStatus.textContent = "تم التعرف على الجهاز";
      return match[1];
    }

    firmwareVersion.textContent = "غير معروف";
    deviceStatus.textContent = "بانتظار جهاز PS4";
    return null;
  },

  initialize() {
    this.detectFirmware();

    if (!this.engineReady) {
      startButton.disabled = true;
      startButton.textContent = "محرك الجيلبريك قيد التجهيز";
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  AmosonyHost.initialize();
});

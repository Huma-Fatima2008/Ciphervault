// CipherVault Main Controller (Encrypt & Decrypt for XOR, Caesar, ROT13, Columnar, Hill)

const cipherSelectEl = document.getElementById("cipherSelect");
const plainTextEl = document.getElementById("plainText");
const cipherKeyEl = document.getElementById("cipherKey");
const outputTextEl = document.getElementById("outputText");
const encryptBtn = document.getElementById("encryptBtn");
const decryptBtn = document.getElementById("decryptBtn");
const clearBtn = document.getElementById("clearBtn");
const keyRowEl = document.getElementById("keyRow");
const keyHintEl = document.getElementById("keyHint");


function xorEncryptHex(text, key) {
  if (!key) return "";
  let hex = "";
  for (let i = 0; i < text.length; i++) {
    const x = text.charCodeAt(i) ^ key.charCodeAt(i % key.length);
    hex += x.toString(16).padStart(2, "0");
  }
  return hex;
}

function xorDecryptHex(hex, key) {
  if (!key) return "";
  const clean = hex.trim();
  let out = "";
  for (let i = 0; i < clean.length; i += 2) {
    const byte = parseInt(clean.slice(i, i + 2), 16);
    if (Number.isNaN(byte)) return "";
    out += String.fromCharCode(byte ^ key.charCodeAt((i / 2) % key.length));
  }
  return out;
}

function updateCipherUI() {
    const cipher = cipherSelectEl.value;

    if (cipher === "baconian") {
        if (keyRowEl) keyRowEl.style.display = "none";
        if (cipherKeyEl) cipherKeyEl.placeholder = "baconian needs no key";
        if (keyHintEl) keyHintEl.textContent = "Baconian cipher uses a fixed encoding (no key needed).";
    } else {
        if (keyRowEl) keyRowEl.style.display = "";
        if (cipher === "caesar") {
            if (cipherKeyEl) cipherKeyEl.placeholder = "Shift number likhein (e.g. 3)";
            if (keyHintEl) keyHintEl.textContent = "Enter a whole number shift (e.g., 3).";
        } else if (cipher === "columnar") {
            if (cipherKeyEl) cipherKeyEl.placeholder = "Keyword likhein (e.g. ZEBRA)";
            if (keyHintEl) keyHintEl.textContent = "Enter a keyword with at least 2 letters (e.g., ZEBRA).";
        } else if (cipher === "hill") {
            if (cipherKeyEl) cipherKeyEl.placeholder = "4 letters key likhein (e.g. GYBN)";
            if (keyHintEl) keyHintEl.textContent = "Enter a 4-letter key with valid 2x2 determinant mod 26 (e.g., GYBN).";
        } else {
            if (cipherKeyEl) cipherKeyEl.placeholder = "Key likhein (e.g. secret)";
            if (keyHintEl) keyHintEl.textContent = "Enter your secret XOR key.";
        }
    }
}

function runOperation(mode) {
    const cipher = cipherSelectEl.value;
    const text = plainTextEl.value;
    const key = cipherKeyEl.value;

    if (!text) {
        alert("Please enter some text first.");
        return;
    }

    if (cipher !== "baconian" && !key) {
        alert("Please enter a secret key.");
        return;
    }

    let output = "";

    if (cipher === "xor") {
      output = mode === "encrypt" 
      ? xorEncryptHex (text, key)
      : xorDecryptHex (text, key);
    } else if (cipher === "caesar") {
        const shift = Number(key);
        if (!Number.isInteger(shift)) {
            alert("Caesar key must be a whole number (e.g., 3).");
            return;
        }
        if (mode === "encrypt") {
            output = typeof caesarEncrypt === "function"
                ? caesarEncrypt(text, shift)
                : encrypt(text, shift);
        } else {
            output = typeof caesarDecrypt === "function"
                ? caesarDecrypt(text, shift)
                : decrypt(text, shift);
        }
    } else if (cipher === "baconian") {
        if (mode === "encrypt") {
            output = typeof baconianEncrypt === "function" ? baconianEncrypt(text) : baconianDecrypt(text);
        } else {
            output = typeof baconianDecrypt === "function" ? baconianDecrypt(text) : baconianEncrypt(text);
        }
    } else if (cipher === "columnar") {
        if (mode === "encrypt") {
            output = encryptColumnar(text, key);
        } else {
            output = typeof decryptColumnar === "function"
                ? decryptColumnar(text, key)
                : "Error: decryptColumnar function not found in columnar.js";
        }
    } else if (cipher === "hill") {
        if (mode === "encrypt") {
            output = encryptHill(text, key);
        } else {
            output = typeof decryptHill === "function"
                ? decryptHill(text, key)
                : "Error: decryptHill function not found in hillCipher.js";
        }
    }

    outputTextEl.value = output;
}

if (encryptBtn) {
    encryptBtn.addEventListener("click", () => runOperation("encrypt"));
}

if (decryptBtn) {
    decryptBtn.addEventListener("click", () => runOperation("decrypt"));
}

if (clearBtn) {
    clearBtn.addEventListener("click", () => {
        plainTextEl.value = "";
        cipherKeyEl.value = "";
        outputTextEl.value = "";
    });
}

if (cipherSelectEl) {
    cipherSelectEl.addEventListener("change", updateCipherUI);
    updateCipherUI();
}
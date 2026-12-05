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

// Aapka apna XOR Cipher function (XOR encryption & decryption symmetric hoti hain)
function xorCipher(text, key) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
        const textCode = text.charCodeAt(i);
        const keyCode = key.charCodeAt(i % key.length);
        result += String.fromCharCode(textCode ^ keyCode);
    }
    return result;
}

function updateCipherUI() {
    const cipher = cipherSelectEl.value;

    if (cipher === "rot13") {
        if (keyRowEl) keyRowEl.style.display = "none";
        if (cipherKeyEl) cipherKeyEl.placeholder = "ROT13 needs no key";
        if (keyHintEl) keyHintEl.textContent = "ROT13 uses a fixed shift of 13 (no key needed).";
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

    if (cipher !== "rot13" && !key) {
        alert("Please enter a secret key.");
        return;
    }

    let output = "";

    if (cipher === "xor") {
        output = xorCipher(text, key);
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
    } else if (cipher === "rot13") {
        if (mode === "encrypt") {
            output = typeof rot13Encrypt === "function" ? rot13Encrypt(text) : rot13Decrypt(text);
        } else {
            output = typeof rot13Decrypt === "function" ? rot13Decrypt(text) : rot13Encrypt(text);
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
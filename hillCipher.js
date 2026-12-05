// Hill Cipher (2x2 Matrix)
// Clean module functions for CipherVault

function encryptHill(plainText, keyText) {
    let text = String(plainText || "").toUpperCase();
    const key = String(keyText || "").toUpperCase().replace(/[^A-Z]/g, "");

    if (key.length !== 4) {
        return "Error: Enter a 4-letter key!";
    }

    const a = key.charCodeAt(0) - 65;
    const b = key.charCodeAt(1) - 65;
    const c = key.charCodeAt(2) - 65;
    const d = key.charCodeAt(3) - 65;

    let det = (a * d - b * c) % 26;
    det = (det + 26) % 26;

    let valid = false;
    for (let i = 1; i < 26; i++) {
        if ((det * i) % 26 === 1) {
            valid = true;
            break;
        }
    }

    if (!valid) {
        return "Error: Invalid Key (determinant has no modular inverse mod 26)!";
    }

    text = text.replace(/[^A-Z]/g, "");
    if (text.length === 0) {
        return "Error: Enter text!";
    }

    if (text.length % 2 !== 0) {
        text += "X";
    }

    let result = "";
    for (let i = 0; i < text.length; i += 2) {
        const x = text.charCodeAt(i) - 65;
        const y = text.charCodeAt(i + 1) - 65;

        const p = (a * x + b * y) % 26;
        const q = (c * x + d * y) % 26;

        result += String.fromCharCode(p + 65);
        result += String.fromCharCode(q + 65);
    }

    return result;
}

function decryptHill(cipherText, keyText) {
    let text = String(cipherText || "").toUpperCase();
    const key = String(keyText || "").toUpperCase().replace(/[^A-Z]/g, "");

    if (key.length !== 4) {
        return "Error: Enter a 4-letter key!";
    }

    let a = key.charCodeAt(0) - 65;
    let b = key.charCodeAt(1) - 65;
    let c = key.charCodeAt(2) - 65;
    let d = key.charCodeAt(3) - 65;

    let det = (a * d - b * c) % 26;
    det = (det + 26) % 26;

    let inverse = -1;
    for (let i = 1; i < 26; i++) {
        if ((det * i) % 26 === 1) {
            inverse = i;
            break;
        }
    }

    if (inverse === -1) {
        return "Error: Invalid Key (determinant has no modular inverse mod 26)!";
    }

    const temp = a;
    a = d;
    d = temp;
    b = -b;
    c = -c;

    const A = (((inverse * a) % 26) + 26) % 26;
    const B = (((inverse * b) % 26) + 26) % 26;
    const C = (((inverse * c) % 26) + 26) % 26;
    const D = (((inverse * d) % 26) + 26) % 26;

    text = text.replace(/[^A-Z]/g, "");
    if (text.length === 0) {
        return "Error: Enter cipher text!";
    }

    if (text.length % 2 !== 0) {
        return "Error: Invalid Cipher Text (length must be even)!";
    }

    let result = "";
    for (let i = 0; i < text.length; i += 2) {
        const x = text.charCodeAt(i) - 65;
        const y = text.charCodeAt(i + 1) - 65;

        const p = (A * x + B * y) % 26;
        const q = (C * x + D * y) % 26;

        result += String.fromCharCode(p + 65);
        result += String.fromCharCode(q + 65);
    }

    return result;
}





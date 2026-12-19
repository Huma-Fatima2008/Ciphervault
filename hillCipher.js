// ======================================
// PERMUTATION BASED HILL CIPHER (2x2)
// ======================================

// Function for Modulo 26
function mod26(number) {
    return ((number % 26) + 26) % 26;
}

// Function to find inverse of determinant
function findInverse(det) {

    for (let i = 1; i < 26; i++) {

        if ((det * i) % 26 === 1) {
            return i;
        }
    }

    return -1;
}

// ======================================
// ENCRYPTION FUNCTION
// ======================================

function encryptHill(plainText, keyText) {

    let text = String(plainText || "").toUpperCase();

    let key = String(keyText || "")
        .toUpperCase()
        .replace(/[^A-Z]/g, "");

    // Check key length
    if (key.length !== 4) {
        return "Error: Enter a 4-letter key!";
    }

    // Convert key into numbers
    let a = key.charCodeAt(0) - 65;
    let b = key.charCodeAt(1) - 65;
    let c = key.charCodeAt(2) - 65;
    let d = key.charCodeAt(3) - 65;

    // Calculate determinant
    let det = mod26(a * d - b * c);

    let inverse = findInverse(det);

    if (inverse === -1) {
        return "Error: Invalid Key!";
    }

    // Remove spaces and special characters
    text = text.replace(/[^A-Z]/g, "");

    if (text.length === 0) {
        return "Error: Enter plain text!";
    }

    // Add X if text length is odd
    if (text.length % 2 !== 0) {
        text += "X";
    }

    let result = "";

    // Hill Cipher Encryption
    for (let i = 0; i < text.length; i += 2) {

        let x = text.charCodeAt(i) - 65;
        let y = text.charCodeAt(i + 1) - 65;

        let p = mod26(a * x + b * y);
        let q = mod26(c * x + d * y);

        // Permutation: Swap positions
        result += String.fromCharCode(q + 65);
        result += String.fromCharCode(p + 65);
    }

    return result;
}

// ======================================
// DECRYPTION FUNCTION
// ======================================

function decryptHill(cipherText, keyText) {

    let text = String(cipherText || "").toUpperCase();

    let key = String(keyText || "")
        .toUpperCase()
        .replace(/[^A-Z]/g, "");

    // Check key length
    if (key.length !== 4) {
        return "Error: Enter a 4-letter key!";
    }

    // Convert key into numbers
    let a = key.charCodeAt(0) - 65;
    let b = key.charCodeAt(1) - 65;
    let c = key.charCodeAt(2) - 65;
    let d = key.charCodeAt(3) - 65;

    // Calculate determinant
    let det = mod26(a * d - b * c);

    let inverse = findInverse(det);

    if (inverse === -1) {
        return "Error: Invalid Key!";
    }

    // Remove spaces and special characters
    text = text.replace(/[^A-Z]/g, "");

    if (text.length === 0) {
        return "Error: Enter cipher text!";
    }

    if (text.length % 2 !== 0) {
        return "Error: Cipher text length must be even!";
    }

    // Calculate inverse key matrix
    let A = mod26(inverse * d);
    let B = mod26(inverse * -b);
    let C = mod26(inverse * -c);
    let D = mod26(inverse * a);

    let result = "";

    // Reverse Permutation + Hill Decryption
    for (let i = 0; i < text.length; i += 2) {

        // Reverse permutation
        let x = text.charCodeAt(i + 1) - 65;
        let y = text.charCodeAt(i) - 65;

        // Apply inverse matrix
        let p = mod26(A * x + B * y);
        let q = mod26(C * x + D * y);

        result += String.fromCharCode(p + 65);
        result += String.fromCharCode(q + 65);
    }

    return result;
}

// ======================================
// END OF PERMUTATION HILL CIPHER
// ======================================

// Caesar Cipher

// Encryption Function
function encrypt(text, key) {
    let result = "";

    for (let i = 0; i < text.length; i++) {
        let ch = text[i];

        if (ch >= 'A' && ch <= 'Z') {
            let code = (ch.charCodeAt(0) - 65 + key) % 26;
            result += String.fromCharCode(code + 65);
        }
        else if (ch >= 'a' && ch <= 'z') {
            let code = (ch.charCodeAt(0) - 97 + key) % 26;
            result += String.fromCharCode(code + 97);
        }
        else {
            result += ch;
        }
    }

    return result;
}

// Decryption Function
function decrypt(text, key) {
    return encrypt(text, (26 - (key % 26)) % 26);
}

// Key Function
function setKey(key) {
    if (!Number.isInteger(key)) {
        throw new Error("Key must be a whole number");
    }
    return ((key % 26) + 26) % 26;
}

// Example
let plaintext = "HELLO";
let key = setKey(3);

let ciphertext = encrypt(plaintext, key);
let originalText = decrypt(ciphertext, key);

console.log("Plain Text:", plaintext);
console.log("Key:", key);
console.log("Encrypted Text:", ciphertext);
console.log("Decrypted Text:", originalText);
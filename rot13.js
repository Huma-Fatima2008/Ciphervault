function rot13Encrypt(plaintext) {
    let result = "";

    for (let i = 0; i < plaintext.length; i++) {
        let char = plaintext[i];
        let code = plaintext.charCodeAt(i);

        if (code >= 65 && code <= 90) {
            result += String.fromCharCode(
                ((code - 65 + 13) % 26) + 65
            );
        }
        else if (code >= 97 && code <= 122) {
            result += String.fromCharCode(
                ((code - 97 + 13) % 26) + 97
            );
        }
        else {
            result += char;
        }
    }
      return result;
}
function rot13Decrypt(ciphertext) {
    return rot13Encrypt(ciphertext);
}
if (typeof window !== "undefined") {
    window.rot13Encrypt = rot13Encrypt;
    window.rot13Decrypt = rot13Decrypt;
}
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        rot13Encrypt,
        rot13Decrypt
    };
}
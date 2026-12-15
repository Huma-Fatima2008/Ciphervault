const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
// Encryption
function baconianEncrypt(plaintext) {
    plaintext = plaintext.toUpperCase();
    let result = [];
    for (let char of plaintext) {

        if (char === " ") {
            result.push("/");
        }
        else if (alphabet.includes(char)) {

            let index = alphabet.indexOf(char);

            let binary = index.toString(2).padStart(5, "0");

            let code = binary
                .replace(/0/g, "A")
                .replace(/1/g, "B");

            result.push(code);
        }
        else {
            throw new Error(
                "Only English letters A-Z and spaces are allowed."
            );
        }
    }

    return result.join(" ");
}
// Decryption
function baconianDecrypt(ciphertext) {

    let result = "";

    let groups = ciphertext.trim().split(/\s+/);

    for (let group of groups) {

        if (group === "/") {
            result += " ";
        }
        else if (/^[AB]{5}$/.test(group)) {

            let binary = group
                .replace(/A/g, "0")
                .replace(/B/g, "1");

            let index = parseInt(binary, 2);

            if (index >= 26) {
                throw new Error("Invalid Baconian code.");
            }

            result += alphabet[index];
        }
        else {
            throw new Error("Invalid Baconian code: " + group);
        }
    }
    return result;
}

// Export functions for CipherVault
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        baconianEncrypt,
        baconianDecrypt
    };
}
// Browser support
if (typeof window !== "undefined") {
    window.baconianEncrypt = baconianEncrypt;
    window.baconianDecrypt = baconianDecrypt;
}
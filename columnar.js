// Columnar Transposition Cipher
// Clean module functions for CipherVault

function encryptColumnar(plainText, keyText) {
    const text = String(plainText || "").toUpperCase();
    const key = String(keyText || "").toUpperCase();

    if (key.length < 2) {
        return "Error: Enter a key with at least 2 letters!";
    }
    if (text.length === 0) {
        return "Error: Enter text!";
    }

    const columns = key.length;
    const rows = Math.ceil(text.length / columns);

    const order = [];
    for (let i = 0; i < columns; i++) {
        order.push(i);
    }

    for (let i = 0; i < columns; i++) {
        for (let j = i + 1; j < columns; j++) {
            if (key[order[i]] > key[order[j]]) {
                const temp = order[i];
                order[i] = order[j];
                order[j] = temp;
            }
        }
    }

    const table = [];
    let position = 0;

    for (let r = 0; r < rows; r++) {
        table[r] = [];
        for (let c = 0; c < columns; c++) {
            if (position < text.length) {
                table[r][c] = text[position];
                position++;
            } else {
                table[r][c] = "";
            }
        }
    }

    let result = "";
    for (let i = 0; i < columns; i++) {
        const col = order[i];
        for (let r = 0; r < rows; r++) {
            result += table[r][col];
        }
    }

    return result;
}

function decryptColumnar(cipherText, keyText) {
    const text = String(cipherText || "").toUpperCase();
    const key = String(keyText || "").toUpperCase();

    if (key.length < 2) {
        return "Error: Enter a key with at least 2 letters!";
    }
    if (text.length === 0) {
        return "Error: Enter cipher text!";
    }

    const columns = key.length;
    const rows = Math.ceil(text.length / columns);
    const extra = text.length % columns;

    const order = [];
    for (let i = 0; i < columns; i++) {
        order.push(i);
    }

    for (let i = 0; i < columns; i++) {
        for (let j = i + 1; j < columns; j++) {
            if (key[order[i]] > key[order[j]]) {
                const temp = order[i];
                order[i] = order[j];
                order[j] = temp;
            }
        }
    }

    const table = [];
    for (let r = 0; r < rows; r++) {
        table[r] = [];
    }

    let position = 0;
    for (let i = 0; i < columns; i++) {
        const col = order[i];
        let columnLength = Math.floor(text.length / columns);

        if (col < extra) {
            columnLength += 1;
        }

        for (let r = 0; r < columnLength; r++) {
            table[r][col] = text[position];
            position++;
        }
    }

    let result = "";
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
            if (table[r][c] !== undefined) {
                result += table[r][c];
            }
        }
    }

    return result;
}
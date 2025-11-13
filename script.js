const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const passwordOutput = document.getElementById('passwordOutput');

function generatePassword() {
    const length = parseInt(document.getElementById('length').value);
    const includeUpper = document.getElementById('uppercase').checked;
    const includeLower = document.getElementById('lowercase').checked;
    const includeNumbers = document.getElementById('numbers').checked;
    const includeSymbols = document.getElementById('symbols').checked;

    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+[]{}|;:,.<>?";

    let charset = "";
    if (includeUpper) charset += upper;
    if (includeLower) charset += lower;
    if (includeNumbers) charset += numbers;
    if (includeSymbols) charset += symbols;

    if (!charset) return ""; // Si no se selecciona nada

    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }
    return password;
}

generateBtn.addEventListener('click', () => {
    passwordOutput.value = generatePassword();
});

copyBtn.addEventListener('click', () => {
    passwordOutput.select();
    passwordOutput.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(passwordOutput.value);
    alert("Contraseña copiada al portapapeles");
});

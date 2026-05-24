const input = document.querySelector("#qr-input");
const button = document.querySelector("#generate");
const qrCode = document.querySelector("#qr-code");

button.addEventListener("click", () => {

    // Clear previous QR
    qrCode.innerHTML = "";

    // Check input empty
    if (input.value.trim() === "") {
        alert("Please enter text or URL");
        return;
    }

    // Generate QR Code
    new QRCode(qrCode, {
        text: input.value,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
    });

});
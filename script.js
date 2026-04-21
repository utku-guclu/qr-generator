document.getElementById("generate").addEventListener("click", generateQR);

function generateQR() {
  console.log("generateQR");
  const text = document.getElementById("input").value;

  if (!text.trim()) {
    alert("Please enter text or URL");
    return;
  }

  document.getElementById("qrcode").innerHTML = "";

  const qrCode = new QRCodeStyling({
    width: 200,
    height: 200,
    data: text,
    type: "svg",
  });

  qrCode.append(document.getElementById("qrcode"));
}

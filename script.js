document.getElementById("convertBtn").addEventListener("click", () => {
  const input = document.getElementById("audioInput").files[0];

  if (!input) {
    alert("Please select a WAV file first.");
    return;
  }

  if (!input.name.endsWith(".wav")) {
    alert("Only .wav files are supported.");
    return;
  }

  alert("Conversion will only work if FFmpeg WASM is integrated. This version is UI only.");

  // Placeholder: Actual conversion logic requires FFmpeg WASM or backend
  // For now, just mock download link
  const downloadLink = document.getElementById("downloadLink");
  downloadLink.href = URL.createObjectURL(input);
  downloadLink.style.display = "inline-block";
  downloadLink.textContent = "Download (WAV)";
});
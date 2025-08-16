function hitungVolumeTabung(r, h) {
  return Math.PI * r * r * h;
}

document.getElementById("myButton").addEventListener("click", function (event) {
  event.preventDefault(); // Stop form reload
  const r = parseFloat(document.getElementById("alas").value);
  const h = parseFloat(document.getElementById("tinggi").value);

  if (isNaN(r) || isNaN(h) || r <= 0 || h <= 0) {
    alert("Masukkan angka yang valid (>0)!");
    return;
  }

  const volume = hitungVolumeTabung(r, h);
  const resultEl = document.getElementById("result");
  resultEl.innerText = "Volume Tabung: " + volume.toFixed(2);
  resultEl.style.display = "block";
  resultEl.style.color = "blue";
  resultEl.style.fontSize = "20px";
  resultEl.style.fontWeight = "bold";
  resultEl.style.textAlign = "center";
  resultEl.style.marginTop = "20px";
});

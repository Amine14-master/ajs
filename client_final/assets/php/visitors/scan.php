<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>Scanner QR - Algeria Job Summit</title>
  <script src="https://unpkg.com/html5-qrcode"></script>
  <style>
    body { 
      font-family: Arial, sans-serif; 
      background: #f0f5ff; 
      display: flex; 
      flex-direction: column; 
      align-items: center; 
      justify-content: center; 
      min-height: 100vh; 
      margin: 0;
    }
    h1 { color: #0d52c4; }
    #qr-reader { width: 350px; margin-top: 20px; }
    #result { margin-top: 20px; font-size: 18px; }
  </style>
</head>
<body>
  <h1>Scanner QR Code - Algeria Job Summit</h1>
  <div id="qr-reader"></div>
  <div id="result">Résultat: <span id="qr-result">Aucun</span></div>

  <script>
    // Function executed when QR is detected
    function onScanSuccess(decodedText, decodedResult) {
      // Stop scanning immediately
      html5QrcodeScanner.clear();

      document.getElementById('qr-result').innerText = decodedText;

      // Automatically call verify.php and open result
      fetch(`assets/php/visitors/verify.php?code=${encodeURIComponent(decodedText)}`)
        .then(response => response.text())
        .then(html => {
          // Display result in new window
          const w = window.open('', '_blank');
          w.document.write(html);
        })
        .catch(err => {
          console.error("Erreur de vérification:", err);
        });
    }

    // Automatically start scanner on page load
    var html5QrcodeScanner = new Html5QrcodeScanner(
      "qr-reader", 
      { fps: 10, qrbox: 250 }
    );

    html5QrcodeScanner.render(onScanSuccess);
  </script>
</body>
</html>
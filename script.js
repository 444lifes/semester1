function cekUmur() {
    var umur = document.getElementById("inputUmur").value;
    umur = parseInt(umur);
    var hasil = document.getElementById("hasil");
    var input = document.getElementById("inputUmur");
    input.classList.remove("shake");
    
    if (umur === 1) {
        hasil.innerHTML = "bayi kicik";
    } 
    else if (umur >= 2 && umur <= 9) {
        hasil.innerHTML = "anak kecil, ngapain mainin ginian dekk??";
    } 
    else if (umur >= 10 && umur <= 16) {
        hasil.innerHTML = "masih bocah ya? belajar yang bener ya adikk";
    } 
    else if (umur >= 17 && umur <= 24) {
        hasil.innerHTML = "wii, anak remaja ye??";
    } 
    else if (umur >= 25 && umur <= 42) {
        hasil.innerHTML = "halo om! udah makan belomm";
    } 
    else if (umur >= 43 && umur <= 63) {
        hasil.innerHTML = "wedeh wong tua koh";
    } 
    else if (umur > 63) {
        input.classList.add("shake");
        hasil.innerHTML = 'yaampun orang tua masih main juga ye';
        bukaPopup();
    } 
    else {
        hasil.innerHTML = "masukin umur woy";
    }
}

function bukaPopup() {
    var popup = document.getElementById("popup");
    var gambarPopup = document.getElementById("gambarPopup");
    
    popup.style.display = "flex";
    gambarPopup.classList.add("gambar-getar");
    
    setTimeout(function() {
        gambarPopup.classList.remove("gambar-getar");
        popup.style.display = "none";
    }, 2000);
}

function tutupPopup() {
    document.getElementById("popup").style.display = "none";
}

window.onclick = function(event) {
    var popup = document.getElementById("popup");
    if (event.target == popup) {
        popup.style.display = "none";
    }
}
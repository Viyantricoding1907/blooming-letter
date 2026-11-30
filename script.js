
const formBox = document.getElementById("formBox");
const giftArea = document.getElementById("giftArea");

const sender = document.getElementById("sender");
const receiver = document.getElementById("receiver");
const message = document.getElementById("message");

const createBtn = document.getElementById("createBtn");
const envelope = document.getElementById("envelope");

const letterSender = document.getElementById("letterSender");
const letterReceiver = document.getElementById("letterReceiver");
const letterMessage = document.getElementById("letterMessage");

const openText = document.getElementById("openText");
const copyBtn = document.getElementById("copyBtn");
const whatsappBtn = document.getElementById("whatsappBtn");
const resetBtn = document.getElementById("resetBtn");
const status = document.getElementById("status");

let suratTerbuka = false;

// MEMBUAT SURAT
function tampilkanSurat(dari, untuk, isi) {

    letterSender.textContent = dari;
    letterReceiver.textContent = untuk;
    letterMessage.textContent = isi;

    formBox.style.display = "none";
    giftArea.style.display = "block";

    envelope.classList.remove("open");
    suratTerbuka = false;

    openText.textContent = "Klik amplop untuk membuka surat 💌";
    status.textContent = "";
}

// TOMBOL BUAT SURAT
createBtn.addEventListener("click", function() {

    const dari = sender.value.trim();
    const untuk = receiver.value.trim();
    const isi = message.value.trim();

    if (!dari || !untuk || !isi) {
        alert("Isi nama pengirim, penerima, dan surat terlebih dahulu!");
        return;
    }

    tampilkanSurat(dari, untuk, isi);

});

// MEMBUKA AMPLOP
envelope.addEventListener("click", function() {

    if (!suratTerbuka) {

        envelope.classList.add("open");
        suratTerbuka = true;

        openText.textContent = "Surat terbuka untukmu ♡";

    } else {

        envelope.classList.remove("open");
        suratTerbuka = false;

        openText.textContent = "Klik untuk membuka surat kembali 💌";

    }

});

// MEMBUAT LINK SURAT
function buatLink() {

    const url = new URL(window.location.href);

    url.search = "";

    url.searchParams.set("from", letterSender.textContent);
    url.searchParams.set("to", letterReceiver.textContent);
    url.searchParams.set("message", letterMessage.textContent);

    return url.toString();

}

// SALIN LINK
copyBtn.addEventListener("click", async function() {

    const link = buatLink();

    try {

        await navigator.clipboard.writeText(link);

        status.textContent = "Link surat berhasil disalin! ♡";

    } catch (error) {

        status.textContent =
            "Tidak bisa menyalin otomatis. Coba gunakan WhatsApp.";

    }

});

// BAGIKAN WHATSAPP
whatsappBtn.addEventListener("click", function() {

    const link = buatLink();

    const teks =
        "Ada surat dan buket bunga khusus untukmu! 🌷💌\n\n" + link;

    const whatsappLink =
        "https://wa.me/?text=" + encodeURIComponent(teks);

    window.open(whatsappLink, "_blank");

});

// MEMBUAT SURAT BARU
resetBtn.addEventListener("click", function() {

    const url = new URL(window.location.href);
    url.search = "";

    window.location.href = url.toString();

});

// MEMBUKA SURAT DARI LINK YANG DIBAGIKAN
const params = new URLSearchParams(window.location.search);

const dariLink = params.get("from");
const untukLink = params.get("to");
const isiLink = params.get("message");

if (dariLink && untukLink && isiLink) {

    tampilkanSurat(dariLink, untukLink, isiLink);

}

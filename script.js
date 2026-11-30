
const form = document.getElementById("formNilai");
const namaInput = document.getElementById("nama");
const nilaiInput = document.getElementById("nilai");
const errorMessage = document.getElementById("errorMessage");

const emptyState = document.getElementById("emptyState");
const resultContent = document.getElementById("resultContent");

const resultNama = document.getElementById("resultNama");
const resultAvatar = document.getElementById("resultAvatar");
const resultNilai = document.getElementById("resultNilai");
const resultStatus = document.getElementById("resultStatus");
const statusDescription = document.getElementById("statusDescription");
const statusBox = document.getElementById("statusBox");
const statusIcon = document.getElementById("statusIcon");
const scoreCircle = document.getElementById("scoreCircle");

const totalSiswaElement = document.getElementById("totalSiswa");
const totalLulusElement = document.getElementById("totalLulus");
const rataRataElement = document.getElementById("rataRata");
const persentaseElement = document.getElementById("persentase");

const tableBody = document.getElementById("tableBody");
const tableEmpty = document.getElementById("tableEmpty");
const recordCount = document.getElementById("recordCount");

const tanggalElement = document.getElementById("tanggal");

const celebrationOverlay = document.getElementById("celebrationOverlay");
const closeCelebration = document.getElementById("closeCelebration");
const celebrationButton = document.getElementById("celebrationButton");
const celebrationTitle = document.getElementById("celebrationTitle");
const celebrationMessage = document.getElementById("celebrationMessage");
const celebrationIcon = document.getElementById("celebrationIcon");
const celebrationName = document.getElementById("celebrationName");
const celebrationScore = document.getElementById("celebrationScore");
const confettiContainer = document.getElementById("confettiContainer");

// Menyimpan data siswa.
let dataSiswa = [];

// Menampilkan tanggal.
const sekarang = new Date();

tanggalElement.textContent = sekarang.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

// Memproses form penilaian.
form.addEventListener("submit", function(event) {
    event.preventDefault();

    errorMessage.textContent = "";

    const nama = namaInput.value.trim();
    const nilai = Number(nilaiInput.value);

    if (nama === "") {
        tampilkanError("Nama siswa wajib diisi.");
        namaInput.focus();
        return;
    }

    if (nilaiInput.value === "" || !Number.isFinite(nilai) || nilai < 0 || nilai > 100) {
        tampilkanError("Nilai harus berada di antara 0 sampai 100.");
        nilaiInput.focus();
        return;
    }

    const status = nilai >= 75 ? "Lulus" : "Tidak Lulus";

    const siswa = {
        nama: nama,
        nilai: nilai,
        status: status
    };

    dataSiswa.push(siswa);

    tampilkanHasil(siswa);
    tampilkanTabel();
    updateStatistik();

    // Menampilkan sambutan berdasarkan hasil siswa.
    if (status === "Lulus") {
        tampilkanCelebration(siswa);
    }

    form.reset();
});

// Menampilkan pesan kesalahan.
function tampilkanError(pesan) {
    errorMessage.textContent = pesan;
}

// Menampilkan hasil penilaian.
function tampilkanHasil(siswa) {
    emptyState.classList.add("hidden");
    resultContent.classList.remove("hidden");

    resultNama.textContent = siswa.nama;
    resultAvatar.textContent = siswa.nama.charAt(0).toUpperCase();
    resultNilai.textContent = siswa.nilai;
    resultStatus.textContent = siswa.status;

    const lulus = siswa.status === "Lulus";

    statusBox.classList.toggle("fail", !lulus);
    scoreCircle.classList.toggle("fail", !lulus);

    statusIcon.textContent = lulus ? "✓" : "!";
    statusDescription.textContent = lulus
        ? "Siswa berhasil memenuhi standar kelulusan."
        : "Siswa belum memenuhi standar kelulusan.";

    resultContent.style.animation = "none";
    void resultContent.offsetWidth;
    resultContent.style.animation = "fadeIn .45s ease";
}

// Menampilkan popup kelulusan.
function tampilkanCelebration(siswa) {
    celebrationIcon.textContent = "🎓";
    celebrationTitle.textContent = "Congratulations!";
    celebrationMessage.textContent =
        `Amazing job, ${siswa.nama}! Kamu berhasil melewati standar penilaian. Terus berkembang dan raih lebih banyak prestasi!`;

    celebrationName.textContent = siswa.nama;
    celebrationScore.textContent = siswa.nilai;

    celebrationOverlay.classList.remove("hidden");

    buatConfetti();
}

// Membuat efek confetti.
function buatConfetti() {
    confettiContainer.innerHTML = "";

    const warna = [
        "#E64772",
        "#F06591",
        "#FFD1E0",
        "#17151A",
        "#FFFFFF",
        "#C92E58",
        "#F6A6C1"
    ];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement("span");

        confetti.className = "confetti";

        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.setProperty(
            "--confetti-color",
            warna[Math.floor(Math.random() * warna.length)]
        );
        confetti.style.setProperty(
            "--fall-duration",
            `${Math.random() * 3 + 2}s`
        );
        confetti.style.setProperty(
            "--fall-delay",
            `${Math.random() * 1.5}s`
        );

        confettiContainer.appendChild(confetti);
    }
}

// Menutup popup.
function tutupCelebration() {
    celebrationOverlay.classList.add("hidden");
    confettiContainer.innerHTML = "";
}

closeCelebration.addEventListener("click", tutupCelebration);
celebrationButton.addEventListener("click", tutupCelebration);

// Menutup popup ketika klik area luar.
celebrationOverlay.addEventListener("click", function(event) {
    if (event.target === celebrationOverlay) {
        tutupCelebration();
    }
});

// Membuat baris tabel.
function tampilkanTabel() {
    tableBody.innerHTML = "";

    dataSiswa.forEach(function(siswa, index) {
        const row = document.createElement("tr");

        const nomor = document.createElement("td");
        nomor.textContent = index + 1;

        const nama = document.createElement("td");
        nama.textContent = siswa.nama;

        const nilai = document.createElement("td");
        nilai.textContent = siswa.nilai;

        const status = document.createElement("td");
        const badge = document.createElement("span");

        badge.textContent = siswa.status;
        badge.className = `table-status ${
            siswa.status === "Lulus" ? "lulus" : "tidak-lulus"
        }`;

        status.appendChild(badge);

        row.append(nomor, nama, nilai, status);
        tableBody.appendChild(row);
    });

    tableEmpty.classList.toggle("hidden", dataSiswa.length > 0);
    recordCount.textContent = `${dataSiswa.length} Records`;
}

// Memperbarui statistik dashboard.
function updateStatistik() {
    const total = dataSiswa.length;

    const jumlahLulus = dataSiswa.filter(function(siswa) {
        return siswa.status === "Lulus";
    }).length;

    const totalNilai = dataSiswa.reduce(function(total, siswa) {
        return total + siswa.nilai;
    }, 0);

    const rataRata = total === 0 ? 0 : totalNilai / total;
    const persentaseLulus = total === 0 ? 0 : (jumlahLulus / total) * 100;

    totalSiswaElement.textContent = total;
    totalLulusElement.textContent = jumlahLulus;
    rataRataElement.textContent = rataRata.toFixed(1);
    persentaseElement.textContent = `${persentaseLulus.toFixed(0)}%`;
}

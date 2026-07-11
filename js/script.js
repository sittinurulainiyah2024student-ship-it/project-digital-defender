// ===============================
// DARK MODE
// ===============================

const darkButton = document.getElementById("darkMode");

if (darkButton) {

    darkButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            darkButton.innerHTML = '<i class="fa-solid fa-sun"></i>';

        } else {

            darkButton.innerHTML = '<i class="fa-solid fa-moon"></i>';

        }

    });

}

// ===============================
// BACK TO TOP
// ===============================

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 200) {

            topBtn.style.display = "block";

        } else {

            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click", function () {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}

// ===============================
// SIMULASI PHISHING
// ===============================

function cekJawaban(phishing) {

    let hasil = document.getElementById("hasil");

    if (!hasil) return;

    if (phishing) {

        hasil.innerHTML = `

        <div style="margin-top:20px;padding:20px;background:#d1fae5;border-radius:10px;">

            <h3 style="color:green;">✔ Jawaban Benar</h3>

            <p>Email tersebut merupakan <b>PHISHING</b>.</p>

            <ul style="text-align:left;">

                <li>Alamat email menggunakan Gmail.</li>

                <li>Bukan domain resmi bank.</li>

                <li>Meminta login melalui link.</li>

                <li>Kalimatnya bersifat mendesak.</li>

                <li>Link terlihat mencurigakan.</li>

            </ul>

        </div>

        `;

    } else {

        hasil.innerHTML = `

        <div style="margin-top:20px;padding:20px;background:#fee2e2;border-radius:10px;">

            <h3 style="color:red;">✖ Jawaban Salah</h3>

            <p>

            Email tersebut adalah phishing.

            Jangan pernah login melalui tautan yang dikirim
            oleh email yang tidak terpercaya.

            </p>

        </div>

        `;

    }

}

// ===============================
// KUNCI JAWABAN KUIS
// ===============================

const jawaban = {

    q1: "b",
    q2: "c",
    q3: "b",
    q4: "a",
    q5: "b",
    q6: "b",
    q7: "a",
    q8: "b",
    q9: "c",
    q10: "b"

};

// ===============================
// CEK KUIS
// ===============================

function cekKuis() {

    let benar = 0;
    let salah = 0;

    for (let i = 1; i <= 10; i++) {

        let pilihan = document.querySelector(`input[name="q${i}"]:checked`);

        if (pilihan) {

            if (pilihan.value === jawaban[`q${i}`]) {

                benar++;

            } else {

                salah++;

            }

        }

    }

    let nilai = benar * 10;

    let pesan = "";

    if (nilai == 100) {

        pesan = "🏆 Luar biasa! Anda menguasai materi keamanan digital.";

    } else if (nilai >= 80) {

        pesan = "🎉 Sangat Baik! Pengetahuan Anda sudah sangat baik.";

    } else if (nilai >= 60) {

        pesan = "👍 Cukup Baik. Terus tingkatkan pengetahuan Anda.";

    } else {

        pesan = "📚 Terus belajar agar lebih memahami keamanan digital.";

    }

    let hasilQuiz = document.getElementById("hasilQuiz");

    if (!hasilQuiz) return;

    hasilQuiz.innerHTML = `

    <div style="
    margin-top:30px;
    padding:25px;
    background:#dbeafe;
    border-radius:15px;
    text-align:center;">

        <h2>Hasil Kuis</h2>

        <h1>${nilai}</h1>

        <p><b>Jawaban Benar :</b> ${benar}</p>

        <p><b>Jawaban Salah :</b> ${salah}</p>

        <br>

        <p>${pesan}</p>

        <br>

        <button class="btn" onclick="ulangKuis()">

            Ulangi Kuis

        </button>

    </div>

    `;

    window.scrollTo({

        top: document.body.scrollHeight,

        behavior: "smooth"

    });

}

// ===============================
// ULANGI KUIS
// ===============================

function ulangKuis() {

    location.reload();

}
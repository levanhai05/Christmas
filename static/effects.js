/* =======================
   ĐẢM BẢO HTML LOAD XONG
======================= */
document.addEventListener("DOMContentLoaded", () => {

    /* ===== TUYẾT RƠI (DÀY + MƯỢT) ===== */
    for (let i = 0; i < 120; i++) {
        const snow = document.createElement("div");
        snow.className = "snowflake";
        snow.innerHTML = "❄";
        snow.style.left = Math.random() * 100 + "vw";
        snow.style.fontSize = Math.random() * 18 + 8 + "px";
        snow.style.animationDuration = Math.random() * 6 + 6 + "s";
        snow.style.opacity = Math.random();
        document.body.appendChild(snow);
    }

    /* ===== ẢNH NGƯỜI YÊU RƠI (10 ẢNH) ===== */
    const imgContainer = document.querySelector(".falling-images");
    if (imgContainer) {
        for (let i = 1; i <= 10; i++) {
            const img = document.createElement("img");
            img.src = `img/img${i}.jpg`;
            img.style.left = Math.random() * 100 + "vw";
            img.style.animationDuration = Math.random() * 6 + 6 + "s";
            img.style.opacity = 0.85;
            imgContainer.appendChild(img);
        }
    }

    /* ===== CLICK → TIM BAY ===== */
    document.addEventListener("click", e => {
        if (e.target.closest(".envelope") || e.target.closest("button")) return;

        for (let i = 0; i < 3; i++) {
            const heart = document.createElement("div");
            heart.className = "heart";
            heart.innerHTML = "❤️";
            heart.style.left = e.clientX + Math.random() * 30 - 15 + "px";
            heart.style.top = e.clientY + Math.random() * 30 - 15 + "px";
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 2000);
        }
    });

    /* ===== SAO BĂNG ===== */
    setInterval(() => {
        const star = document.createElement("div");
        star.className = "star";
        star.style.top = Math.random() * 200 + "px";
        star.style.left = Math.random() * 100 + "vw";
        document.body.appendChild(star);
        setTimeout(() => star.remove(), 1200);
    }, 2000);

    /* ===== ÁNH SÁNG THEO CHUỘT (LẠNH – MÙA ĐÔNG) ===== */
    const light = document.createElement("div");
    light.className = "cursor-light";
    document.body.appendChild(light);

    document.addEventListener("mousemove", e => {
        light.style.left = e.clientX - 120 + "px";
        light.style.top = e.clientY - 120 + "px";
    });

    /* ===== VIDEO KẾT THÚC → HIỆN NỘI DUNG ===== */
    const video = document.getElementById("introVideo");
    const content = document.getElementById("content");

    if (video && content) {
        video.addEventListener("ended", () => {
            content.style.visibility = "visible";
            content.style.opacity = "1";
            content.classList.remove("hidden");
            content.classList.add("show");
        });
    }

    /* ===== CHỮ BAY NHẸ (ROMANTIC) ===== */
    setInterval(() => {
        const text = document.createElement("div");
        text.innerHTML = "Anh yêu em ❤️";
        text.style.position = "fixed";
        text.style.left = Math.random() * 80 + "vw";
        text.style.bottom = "-30px";
        text.style.fontSize = "18px";
        text.style.color = "pink";
        text.style.opacity = 0.8;
        text.style.pointerEvents = "none";
        text.style.animation = "textFly 6s linear forwards";
        document.body.appendChild(text);
        setTimeout(() => text.remove(), 6000);
    }, 4000);

});

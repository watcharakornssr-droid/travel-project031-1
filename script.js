
document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".slideshow .slide");
    const dotsContainer = document.getElementById("slideDots");
    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");

    if (slides.length > 0) {
        let currentSlide = 0;

        if (dotsContainer) {
            dotsContainer.innerHTML = "";

            slides.forEach((slide, index) => {
                const dot = document.createElement("button");
                dot.type = "button";
                dot.className = "dot";
                dot.setAttribute("aria-label", "ภาพที่ " + (index + 1));

                dot.addEventListener("click", function () {
                    showSlide(index);
                });

                dotsContainer.appendChild(dot);
            });
        }

        function showSlide(index) {
            currentSlide = (index + slides.length) % slides.length;

            slides.forEach((slide, i) => {
                slide.classList.toggle("active", i === currentSlide);
            });

            if (dotsContainer) {
                dotsContainer.querySelectorAll(".dot").forEach((dot, i) => {
                    dot.classList.toggle("active", i === currentSlide);
                });
            }
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", function () {
                showSlide(currentSlide - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                showSlide(currentSlide + 1);
            });
        }

        showSlide(0);

        // เปลี่ยนภาพทุก 3 วินาที
        if (slides.length > 1) {
            setInterval(function () {
                showSlide(currentSlide + 1);
            }, 3000);
        }
    }

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const username = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value;
            const role = document.getElementById("role").value;
            const message = document.getElementById("loginMessage");

            const member = (
                username === "demo" &&
                password === "demo123" &&
                role === "member"
            );

            const admin = (
                username === "admin" &&
                password === "admin123" &&
                role === "admin"
            );

            if (member || admin) {
                sessionStorage.setItem("travelUser", username);
                sessionStorage.setItem("travelRole", role);

                message.textContent = "เข้าสู่ระบบสำเร็จ!";
                message.style.color = "green";

                setTimeout(function () {
                    window.location.href = "index.html";
                }, 1000);

            } else {
                message.textContent = "ชื่อผู้ใช้ รหัสผ่าน หรือประเภทผู้ใช้ไม่ถูกต้อง";
                message.style.color = "red";
            }
        });
    }

    const togglePassword = document.getElementById("togglePassword");
    const passwordInput = document.getElementById("password");

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener("click", function () {
            const isHidden = passwordInput.type === "password";

            passwordInput.type = isHidden ? "text" : "password";
            togglePassword.textContent = isHidden ? "ซ่อน" : "แสดง";
        });
    }


    const username = sessionStorage.getItem("travelUser");
    const loginMenu = document.getElementById("loginMenu");
    const userMenu = document.getElementById("userMenu");
    const welcomeUser = document.getElementById("welcomeUser");
    const logoutBtn = document.getElementById("logoutBtn");

    if (username) {
        if (loginMenu) loginMenu.style.display = "none";
        if (userMenu) userMenu.style.display = "flex";

        if (welcomeUser) {
            welcomeUser.textContent = "สวัสดี, " + username;
        }
    } else {
        if (loginMenu) loginMenu.style.display = "";
        if (userMenu) userMenu.style.display = "none";
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            sessionStorage.removeItem("travelUser");
            sessionStorage.removeItem("travelRole");

            window.location.href = "login.html";
        });
    }

});


/* ===== ค้นหาสถานที่เที่ยวในประจวบคีรีขันธ์ (หน้าแรก) ===== */
document.addEventListener("DOMContentLoaded", function () {
    const districtSelect = document.getElementById("districtSelect");
    if (!districtSelect) return;

    const tambonSelect = document.getElementById("tambonSelect");
    const keywordInput = document.getElementById("keywordInput");
    const searchForm = document.getElementById("searchForm");
    const chipsBox = document.getElementById("keywordChips");
    const statusEl = document.getElementById("searchStatus");
    const mapFrame = document.getElementById("mapFrame");
    const openMapLink = document.getElementById("openMapLink");
    const resultsBox = document.getElementById("placeResults");

    const PROVINCE = "ประจวบคีรีขันธ์";
    const KEYWORDS = ["ที่เที่ยว", "ชายหาด", "วัด", "จุดชมวิว", "ตลาด", "ร้านอาหาร", "คาเฟ่", "ที่พัก"];

    // ข้อมูลอำเภอ ตำบล และสถานที่แนะนำ (แก้ไข/เพิ่มได้ตามต้องการ)
    const DATA = {
    "เมืองประจวบคีรีขันธ์": {
        "tambons": [
            "ประจวบคีรีขันธ์",
            "เกาะหลัก",
            "คลองวาฬ",
            "ห้วยทราย",
            "อ่าวน้อย",
            "บ่อนอก"
        ],
        "places": [
            {
                "n": "เขาช่องกระจก",
                "t": "ประจวบคีรีขันธ์",
                "img": "images/Kaow.jpg",
                "d": "ภูเขาเตี้ยกลางเมืองประจวบฯ ชื่อมาจากช่องทะลุทางทิศเหนือที่มองดูคล้ายกรอบกระจก บนยอดเขามีวัดธรรมิการามวรวิหารและจุดชมวิว 360 องศา มองเห็นอ่าวประจวบ อ่าวมะนาว และอ่าวน้อย",
                "hours": "ทุกวัน 05.00 - 20.00 น.",
                "fee": "ไม่เสียค่าเข้าชม",
                "tips": [
                    "เดินขึ้นบันไดคอนกรีต 396 ขั้น",
                    "ถ้ำเทวาสถิตย์เป็นจุดชมพระอาทิตย์ขึ้น",
                    "ระวังลิงแย่งของ"
                ]
            },
            {
                "n": "ศาลหลักเมืองประจวบคีรีขันธ์",
                "t": "ประจวบคีรีขันธ์",
                "img": "images/lukmuang.jpg",
                "d": "ศาลหลักเมืองทรงจตุรมุขยอดปรางค์ 9 ชั้น ผสมศิลปะลพบุรีกับศิลปะไทย องค์หลักเมืองนาม \"จตุโชค\" ทำจากไม้ตะเคียน ยอดแกะสลักเป็น 4 เศียร 4 พักตร์",
                "hours": "ทุกวัน 08.00 - 19.00 น.",
                "fee": "ไม่เสียค่าเข้าชม",
                "tips": [
                    "ตั้งอยู่ถนนสละชีพ ตรงข้ามศาลากลางจังหวัด",
                    "อยู่ใกล้เขาช่องกระจก"
                ]
            },
            {
                "n": "สะพานปลา",
                "t": "ประจวบคีรีขันธ์",
                "img": "images/sapanpla.jpg",
                "d": "ท่าเรือประมงของเมืองประจวบฯ ชมวิถีชีวิตชาวประมงและเลือกซื้ออาหารทะเลสด",
                "hours": "",
                "fee": "ไม่เสียค่าเข้าชม",
                "tips": [
                    "ไปช่วงเช้าหรือเย็นจะได้บรรยากาศดี"
                ]
            },
            {
                "n": "อ่าวมะนาว",
                "t": "เกาะหลัก",
                "img": "images/aomanow.jpg",
                "d": "อยู่ในพื้นที่กองบิน 5 ชายหาดสะอาด น้ำตื้นเล่นน้ำได้ มีค่างแว่นถิ่นใต้ และแหล่งประวัติศาสตร์สมัยสงครามโลกครั้งที่ 2",
                "hours": "",
                "fee": "ค่าเช่าเตียงผ้าใบประมาณ 20–25 บาท",
                "tips": [
                    "เป็นพื้นที่ทหาร ควรพกบัตรประชาชน"
                ]
            },
            {
                "n": "เขาล้อมหมวก",
                "t": "เกาะหลัก",
                "img": "images/KLM.jpg",
                "d": "ยอดเขาหินปูนในเขตทหารกองบิน 5 จุดชมวิวเมืองสามอ่าว",
                "hours": "เปิดให้ขึ้นเฉพาะวันหยุดหรือช่วงเทศกาลพิเศษ",
                "fee": "",
                "tips": []
            },
            {
                "n": "ศาลเจ้าพ่อเขาล้อมหมวก",
                "t": "เกาะหลัก",
                "img": "images/C.jpg",
                "d": "ตั้งอยู่ใกล้เชิงเขาล้อมหมวกในเขตอุทยานประวัติศาสตร์ เป็นที่เคารพสักการะของคนในพื้นที่และนักท่องเที่ยว",
                "hours": "",
                "fee": "",
                "tips": []
            },
            {
                "n": "ถนนคนเดินประจวบคีรีขันธ์",
                "t": "เกาะหลัก",
                "img": "images/Ta.jpg",
                "d": "ตลาดนัดริมทะเลบริเวณอ่าวประจวบคีรีขันธ์ มีอาหารทะเลสดและของกินราคาย่อมเยา",
                "hours": "วันศุกร์–เสาร์ 16:00–20:00 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "เมืองการ์ตูน",
                "t": "เกาะหลัก",
                "img": "images/ma.jpg",
                "d": "แหล่งเรียนรู้และกิจกรรมระบายสี",
                "hours": "จันทร์–ศุกร์ 09:00–16:00 น. เสาร์–อาทิตย์ 08:30–17:30 น.",
                "fee": "เริ่มต้น 20 บาท",
                "tips": []
            },
            {
                "n": "วนอุทยานเขาตาม่องล่าย",
                "t": "อ่าวน้อย",
                "img": "images/tam.png",
                "d": "มีจุดชมวิวและเส้นทางศึกษาธรรมชาติ",
                "hours": "ทุกวัน 08:00–16:30 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "วัดอ่าวน้อย",
                "t": "อ่าวน้อย",
                "img": "images/o.jpg",
                "d": "โดดเด่นด้วยพระอุโบสถไม้สักทองและถ้ำพระนอนที่ประดิษฐานพระพุทธไสยาสน์",
                "hours": "ทุกวัน 08:00–17:00 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "วัดคลองวาฬ พระอารามหลวง",
                "t": "คลองวาฬ",
                "img": "images/w.jpg",
                "d": "วัดใหญ่บรรยากาศสงบ อยู่ใกล้ชายฝั่งทะเล",
                "hours": "เปิดทุกวัน",
                "fee": "",
                "tips": []
            }
        ]
    },
    "กุยบุรี": {
        "tambons": [
            "กุยบุรี",
            "กุยเหนือ",
            "เขาแดง",
            "ดอนยายหนู",
            "สามกระทาย",
            "หาดขาม"
        ],
        "places": [
            {
                "n": "อุทยานแห่งชาติเขาสามร้อยยอด (โซนเขาแดง)",
                "t": "เขาแดง",
                "img": "images/on.jpeg",
                "d": "ครอบคลุมพื้นที่ป่าชายเลน ภูเขาหินปูน และจุดชมวิว",
                "hours": "ทุกวัน 08:00–16:30 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "จุดชมวิวเขาแดง",
                "t": "เขาแดง",
                "img": "images/kred.jpg",
                "d": "จุดชมวิวภูเขาและชายฝั่ง",
                "hours": "เปิดทุกวันช่วงเช้า–บ่าย",
                "fee": "",
                "tips": []
            },
            {
                "n": "ล่องเรือคลองเขาแดง",
                "t": "เขาแดง",
                "img": "images/cla.jpg",
                "d": "ล่องเรือชมป่าชายเลน เขาหินปูน และวิถีประมง",
                "hours": "ทุกวัน 08:30–16:30 น.",
                "fee": "ค่าเรือประมาณ 500 บาท (นั่งได้ 5–6 คน)",
                "tips": []
            },
            {
                "n": "ถ้ำไทร",
                "t": "เขาแดง",
                "img": "images/tt.jpg",
                "d": "ถ้ำในเขตอุทยานฯ มีโอกาสพบค่างแว่นถิ่นใต้",
                "hours": "ทุกวัน 09:00–15:30 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "วัดเขาแดง",
                "t": "เขาแดง",
                "img": "images/wdr.jpg",
                "d": "วัดบรรยากาศเงียบสงบติดเส้นทางล่องเรือคลองเขาแดง",
                "hours": "ทุกวัน 08:00–17:00 น.",
                "fee": "",
                "tips": []
            }
        ]
    },
    "ทับสะแก": {
        "tambons": [
            "ทับสะแก",
            "อ่างทอง",
            "นาหูกวาง",
            "เขาล้อม",
            "ห้วยยาง",
            "แสงอรุณ"
        ],
        "places": [
            {
                "n": "อุทยานแห่งชาติน้ำตกห้วยยาง",
                "t": "ห้วยยาง",
                "img": "images/hy.jpg",
                "d": "น้ำตกท่ามกลางป่าดิบชื้นร่มรื่น",
                "hours": "ทุกวัน 08:30–16:30 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "หาดวนกร",
                "t": "ห้วยยาง",
                "img": "images/had.jpg",
                "d": "ชายหาดในเขตอุทยานแห่งชาติหาดวนกร บรรยากาศเงียบสงบ มีทิวสนร่มรื่น",
                "hours": "เปิดตลอด 24 ชั่วโมง",
                "fee": "",
                "tips": []
            }
        ]
    },
    "บางสะพาน": {
        "tambons": [
            "กำเนิดนพคุณ",
            "พงศ์ประศาสน์",
            "ร่อนทอง",
            "ธงชัย",
            "ชัยเกษม",
            "ทองมงคล",
            "แม่รำพึง"
        ],
        "places": [
            {
                "n": "อ่าวบ่อทองหลางและทะเลแหวก",
                "t": "แม่รำพึง",
                "img": "images/v.jpg",
                "d": "อ่าวโค้งสวยงามและจุดชมทะเลแหวกยามน้ำลง ใกล้บ้านกรูด",
                "hours": "10:00–21:00 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "วัดบ่อทองหลาง",
                "t": "แม่รำพึง",
                "img": "images/va.jpg",
                "d": "วัดริมทะเลใกล้จุดชมทะเลแหวก",
                "hours": "เปิดตลอด 24 ชั่วโมง",
                "fee": "",
                "tips": []
            },
            {
                "n": "น้ำตกไทรคู่",
                "t": "ร่อนทอง",
                "img": "images/n.jpg",
                "d": "น้ำตกหลายชั้นในป่าธรรมชาติ",
                "hours": "เปิดให้บริการ",
                "fee": "",
                "tips": []
            },
            {
                "n": "แหล่งท่องเที่ยวร่อนทองบางสะพาน",
                "t": "ร่อนทอง",
                "img": "images/ra.jpg",
                "d": "กิจกรรมร่อนทองตามวิถีท้องถิ่น",
                "hours": "",
                "fee": "ค่าอุปกรณ์ประมาณ 100 บาท/คน",
                "tips": []
            },
            {
                "n": "บุราณบ้านสวน",
                "t": "ร่อนทอง",
                "img": "images/b.jpg",
                "d": "แหล่งท่องเที่ยวเชิงเกษตรและอาหารชุมชน (ควรสั่งล่วงหน้า)",
                "hours": "",
                "fee": "",
                "tips": []
            },
            {
                "n": "วนอุทยานห้วยน้ำซับ",
                "t": "ทองมงคล",
                "img": "images/vn.jpg",
                "d": "เส้นทางเดินป่าและจุดชมวิว",
                "hours": "ทุกวัน 08:00–16:00 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "หาดดอนสำราญ",
                "t": "ธงชัย",
                "img": "images/hadd.jpg",
                "d": "ชายหาดบรรยากาศเงียบสงบ คนไม่พลุกพล่าน",
                "hours": "",
                "fee": "",
                "tips": []
            },
            {
                "n": "หาดสวนหลวง (Suan Luang Beach)",
                "t": "พงศ์ประศาสน์",
                "img": "images/hl.jpg",
                "d": "ชายหาดบรรยากาศสงบ เหมาะแก่การพักผ่อน",
                "hours": "เปิดตลอด 24 ชั่วโมง",
                "fee": "",
                "tips": []
            }
        ]
    },
    "บางสะพานน้อย": {
        "tambons": [
            "บางสะพาน",
            "ช้างแรก",
            "ไชยราช",
            "ทรายทอง",
            "หนองหิน",
            "ปากแพรก"
        ],
        "places": [
            {
                "n": "ท่าเรือไปเกาะทะลุ",
                "t": "บางสะพาน",
                "img": "images/taa.jpg",
                "d": "จุดขึ้นเรือไปดำน้ำและเที่ยวเกาะทะลุ",
                "hours": "ทุกวัน 07:30–20:00 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "วัดคลองน้ำเค็ม",
                "t": "บางสะพาน",
                "img": "images/wan.jpg",
                "d": "วัดท้องถิ่นในตำบลบางสะพาน",
                "hours": "เปิดตลอด 24 ชั่วโมง",
                "fee": "",
                "tips": []
            },
            {
                "n": "วัดละหาน",
                "t": "บางสะพาน",
                "img": "images/bo.jpg",
                "d": "วัดในพื้นที่ตำบลบางสะพาน",
                "hours": "เปิดตลอด 24 ชั่วโมง",
                "fee": "",
                "tips": []
            },
            {
                "n": "ผาฝั่งแดง",
                "t": "ทรายทอง",
                "img": "images/fr.jpg",
                "d": "หน้าผาดินสีแดงส้มริมทะเลที่เป็นจุดถ่ายรูปโดดเด่น",
                "hours": "เปิดตลอด 24 ชั่วโมง",
                "fee": "",
                "tips": []
            },
            {
                "n": "เกาะสิงห์",
                "t": "ทรายทอง",
                "img": "images/gs.jpg",
                "d": "เกาะในเขตตำบลทรายทอง",
                "hours": "",
                "fee": "",
                "tips": []
            },
            {
                "n": "หาดแหลมสน",
                "t": "ปากแพรก",
                "img": "images/lam.jpg",
                "d": "ชายหาดฝั่งตรงข้ามเกาะทะลุ มีคลองคดเคี้ยวด้านหลัง",
                "hours": "เปิดตลอด 24 ชั่วโมง",
                "fee": "",
                "tips": []
            }
        ]
    },
    "ปราณบุรี": {
        "tambons": [
            "ปราณบุรี",
            "ปากน้ำปราณ",
            "เขาน้อย",
            "เขาจ้าว",
            "หนองตาแต้ม",
            "วังก์พง"
        ],
        "places": [
            {
                "n": "ตาล 3 ต้น ปากน้ำปราณบุรี",
                "t": "ปากน้ำปราณ",
                "img": "images/cl.jpg",
                "d": "จุดถ่ายรูปริมทะเลบรรยากาศโปร่งโล่ง ยอดนิยมช่วงเช้าและเย็น",
                "hours": "",
                "fee": "",
                "tips": []
            },
            {
                "n": "วนอุทยานปราณบุรี",
                "t": "ปากน้ำปราณ",
                "img": "images/pla.jpg",
                "d": "เส้นทางเดินศึกษาธรรมชาติป่าชายเลนบนสะพานไม้",
                "hours": "ทุกวัน 08:30–17:00 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "จุดชมวิวเขากะโหลก",
                "t": "ปากน้ำปราณ",
                "img": "images/kk.jpg",
                "d": "ชมวิวชายฝั่งและแนวเขาหินปูนริมทะเล",
                "hours": "เปิดทุกวัน",
                "fee": "",
                "tips": []
            },
            {
                "n": "วนอุทยานท้าวโกษา",
                "t": "ปากน้ำปราณ",
                "img": "images/wank.jpg",
                "d": "พื้นที่ชายหาดและจุดพักผ่อนบรรยากาศเงียบสงบ",
                "hours": "",
                "fee": "",
                "tips": []
            },
            {
                "n": "ศาลเจ้าแม่ทับทิมทอง",
                "t": "ปากน้ำปราณ",
                "img": "images/map.jpg",
                "d": "ศาลเจ้าริมปากน้ำปราณบุรี มีวิวแม่น้ำและทะเล",
                "hours": "เปิดทุกวัน",
                "fee": "",
                "tips": []
            },
            {
                "n": "Paknampran Beach Park",
                "t": "ปากน้ำปราณ",
                "img": "images/pb.jpg",
                "d": "พื้นที่พักผ่อนริมชายหาดปากน้ำปราณ",
                "hours": "เปิดตลอด 24 ชั่วโมง",
                "fee": "",
                "tips": []
            },
            {
                "n": "ศาลหลักเมืองปราณบุรี",
                "t": "ปราณบุรี",
                "img": "images/chl.jpg",
                "d": "สถานที่สักการะคู่เมืองและจุดปล่อยปลา",
                "hours": "ทุกวัน 08:00–17:00 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "วัดปราณบุรี",
                "t": "ปราณบุรี",
                "img": "images/wp.jpg",
                "d": "วัดเก่าแก่ในตัวอำเภอปราณบุรี อยู่ใกล้ศาลหลักเมืองเก่า",
                "hours": "",
                "fee": "",
                "tips": []
            },
            {
                "n": "ถนนคนเดินปราณบุรี",
                "t": "ปราณบุรี",
                "img": "images/tat.jpg",
                "d": "ถนนคนเดินประจำอำเภอ",
                "hours": "วันเสาร์ 16:00–21:00 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "อ่างเก็บน้ำเขื่อนปราณบุรี",
                "t": "เขาจ้าว",
                "img": "images/a.jpg",
                "d": "จุดชมวิวสันเขื่อนและพระอาทิตย์ตก บรรยากาศเงียบสงบ",
                "hours": "",
                "fee": "ไม่มีค่าเข้าชม",
                "tips": []
            },
            {
                "n": "สะพานดำ (สะพานข้ามแม่น้ำปราณบุรี)",
                "t": "วังก์พง",
                "img": "images/sb.jpg",
                "d": "จุดถ่ายรูปและชมวิวริมแม่น้ำปราณบุรี",
                "hours": "",
                "fee": "",
                "tips": []
            }
        ]
    },
    "หัวหิน": {
        "tambons": [
            "หัวหิน",
            "หนองพลับ",
            "หินเหล็กไฟ",
            "หนองแก",
            "ทับใต้",
            "ห้วยสัตว์ใหญ่",
            "บึงนคร"
        ],
        "places": [
            {
                "n": "หาดหัวหิน",
                "t": "หัวหิน",
                "img": "images/ch.jpg",
                "d": "ชายหาดเก่าแก่ของเมืองตากอากาศ ทรายละเอียด น้ำทะเลสวย ใกล้โรงแรม ร้านอาหาร และตลาด",
                "hours": "เปิดตลอดวัน",
                "fee": "ไม่เสียค่าเข้าชม",
                "tips": [
                    "ตกลงราคาก่อนใช้บริการต่างๆ ริมหาด"
                ]
            },
            {
                "n": "สถานีรถไฟหัวหิน",
                "t": "หัวหิน",
                "img": "images/H.jpg",
                "d": "สถานีรถไฟสถาปัตยกรรมไทยโบราณสีสันสวยงาม เป็นจุดถ่ายภาพยอดนิยมและเป็นหนึ่งในสัญลักษณ์ของเมืองหัวหิน",
                "hours": "",
                "fee": "ไม่เสียค่าเข้าชม",
                "tips": [
                    "ถ่ายภาพสวยในช่วงเช้าและเย็น"
                ]
            },
            {
                "n": "หมู่บ้านช้างหัวหิน",
                "t": "หัวหิน",
                "img": "images/maaa.jpg",
                "d": "กิจกรรมใกล้ชิดช้างและให้อาหาร",
                "hours": "ทุกวัน 09:00–17:00 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "ย่านเมืองหัวหินและตลาดโต้รุ่ง",
                "t": "หัวหิน",
                "img": "images/to.jpg",
                "d": "แหล่งชิมอาหารและเดินเล่นยามค่ำคืน รวมถึงจุดแลนด์มาร์กสำคัญอย่างสถานีรถไฟหัวหิน",
                "hours": "",
                "fee": "",
                "tips": [
                    "เปรียบเทียบราคาก่อนซื้อ"
                ]
            },
            {
                "n": "จุดชมวิวเขาหินเหล็กไฟ",
                "t": "หินเหล็กไฟ",
                "img": "images/kt.jpg",
                "d": "จุดชมวิวมองเห็นตัวเมืองหัวหินและทะเลกว้าง",
                "hours": "",
                "fee": "",
                "tips": [
                    "ควรไปช่วงเช้าหรือเย็นเพื่อหลีกเลี่ยงแดดร้อน"
                ]
            },
            {
                "n": "จุดชมวิวเขาตะเกียบ",
                "t": "หนองแก",
                "img": "images/taak.jpg",
                "d": "ชมวิวทะเลหัวหิน ภูเขา และวัดเขาตะเกียบได้โดยรอบ",
                "hours": "",
                "fee": "",
                "tips": [
                    "ระวังลิงแย่งของ"
                ]
            },
            {
                "n": "ดูแพะเขื่อนปราณบุรี",
                "t": "หนองพลับ",
                "img": "images/paa.jpg",
                "d": "จุดชมวิวและให้อาหารแพะ",
                "hours": "ทุกวัน 10:00–17:00 น.",
                "fee": "ค่าอาหาร/นมป้อนแพะประมาณ 20 บาท",
                "tips": []
            },
            {
                "n": "น้ำตกป่าละอู",
                "t": "ห้วยสัตว์ใหญ่",
                "img": "images/par.jpg",
                "d": "น้ำตกหลายชั้นในเขตอุทยานแห่งชาติแก่งกระจานฝั่งอำเภอหัวหิน",
                "hours": "ทุกวัน 08:00–16:00 น.",
                "fee": "",
                "tips": []
            }
        ]
    },
    "สามร้อยยอด": {
        "tambons": [
            "สามร้อยยอด",
            "ศิลาลอย",
            "ไร่เก่า",
            "ไร่ใหม่",
            "ศาลาลัย"
        ],
        "places": [
            {
                "n": "ถ้ำพระยานคร",
                "t": "สามร้อยยอด",
                "img": "images/tp.jpg",
                "d": "ถ้ำขนาดใหญ่ที่มีปล่องแสงสว่างส่องลงมายังพระที่นั่งคูหาคฤหาสน์",
                "hours": "08:30–15:30 น.",
                "fee": "",
                "tips": []
            },
            {
                "n": "ศูนย์ศึกษาธรรมชาติ (บึงบัว) อุทยานแห่งชาติเขาสามร้อยยอด",
                "t": "สามร้อยยอด",
                "img": "images/cnk.jpg",
                "d": "เดินสะพานไม้ชมทุ่งบัวและนกน้ำ หรือเช่าเรือล่องชมบึงบัว",
                "hours": "ทุกวัน 08:30–16:30 น.",
                "fee": "ค่าเข้าอุทยานฯ คนไทย ผู้ใหญ่ 40 บาท เด็ก 20 บาท",
                "tips": []
            },
            {
                "n": "ถ้ำแก้ว",
                "t": "สามร้อยยอด",
                "img": "images/tlk.jpg",
                "d": "ถ้ำหินปูนในเขตอุทยานแห่งชาติเขาสามร้อยยอด",
                "hours": "ทุกวัน 08:00–15:30 น.",
                "fee": "ค่าเช่าไฟฉายประมาณ 40 บาท",
                "tips": []
            },
            {
                "n": "หาดบางปู",
                "t": "สามร้อยยอด",
                "img": "images/ba.jpg",
                "d": "ชายหาดและจุดขึ้นเรือไปถ้ำพระยานคร มีร้านค้าและที่จอดรถ",
                "hours": "เปิดตลอด 24 ชั่วโมง",
                "fee": "",
                "tips": []
            },
            {
                "n": "ถ้ำเขาจูบกัน ท่าเรือชมทุ่ง เกาะไผ่แคมป์ปิ้ง",
                "t": "ไร่ใหม่",
                "img": "images/j.jpg",
                "d": "ท่าเรือล่องเรือชมทุ่งสามร้อยยอดและถ้ำเขาจูบกัน",
                "hours": "ทุกวัน 06:00–17:00 น.",
                "fee": "ค่าเรือเหมาลำ (1–4 ท่าน) ประมาณ 600 บาท",
                "tips": []
            },
            {
                "n": "วัดไร่ใหม่สามัคคี",
                "t": "ไร่ใหม่",
                "img": "images/ri.jpg",
                "d": "วัดชุมชนในพื้นที่ตำบลไร่ใหม่",
                "hours": "",
                "fee": "",
                "tips": []
            },
            {
                "n": "ทุ่งสามร้อยยอดด้านเหนือและจุดเช็คอินเขาสามร้อยยอด",
                "t": "ศิลาลอย",
                "img": "images/sam.jpg",
                "d": "จุดชมวิวภูเขาหินปูนและทุ่งธรรมชาติ",
                "hours": "",
                "fee": "",
                "tips": []
            },
            {
                "n": "เกาะมอญ เกาะไผ่",
                "t": "ไร่เก่า",
                "img": "images/mol.jpg",
                "d": "จุดล่องเรือชมวิวเกาะและธรรมชาติรอบพื้นที่",
                "hours": "ทุกวัน 07:00–16:00 น.",
                "fee": "",
                "tips": []
            }
        ]
    }
};

    // เติมรายชื่อ อำเภอ
    Object.keys(DATA).forEach(function (d) {
        const opt = document.createElement("option");
        opt.value = d;
        opt.textContent = "อ." + d;
        districtSelect.appendChild(opt);
    });

    // สร้างปุ่มคำค้นหา
    KEYWORDS.forEach(function (k) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip";
        b.textContent = k;
        b.addEventListener("click", function () {
            keywordInput.value = k;
            search();
        });
        chipsBox.appendChild(b);
    });

    function areaText() {
        const d = districtSelect.value;
        const t = tambonSelect.value;
        let text = "";
        if (t) text += "ต." + t + " ";
        if (d) text += "อ." + d + " ";
        return text + "จ." + PROVINCE;
    }

    function setMap(query, zoom) {
        const q = encodeURIComponent(query);
        mapFrame.src = "https://www.google.com/maps?q=" + q + "&hl=th&z=" + zoom + "&output=embed";
        openMapLink.href = "https://www.google.com/maps/search/?api=1&query=" + q;
    }

    function updateChips() {
        chipsBox.querySelectorAll(".chip").forEach(function (c) {
            c.classList.toggle("active", c.textContent === keywordInput.value.trim());
        });
    }

    function renderPlaces() {
        resultsBox.innerHTML = "";
        const d = districtSelect.value;
        const t = tambonSelect.value;
        if (!d) return;

        let list = DATA[d].places;
        if (t) {
            list = list.filter(function (p) { return p.t === t; });
        }

        if (list.length === 0) {
            const msg = document.createElement("p");
            msg.textContent = "ยังไม่มีสถานที่แนะนำในพื้นที่นี้ ลองกดคำค้นหาด้านบนเพื่อค้นหาบน Google Map";
            resultsBox.appendChild(msg);
            return;
        }

        list.forEach(function (p) {
            const q = p.n + " " + d + " " + PROVINCE;
            const item = document.createElement("article");
            item.className = "place-item";

            // รูปภาพ (ถ้าโหลดไม่ได้จะแสดงกรอบว่างแทน)
            const imgWrap = document.createElement("div");
            imgWrap.className = "place-img";
            const img = document.createElement("img");
            img.src = p.img || "";
            img.alt = p.n;
            img.loading = "lazy";
            img.addEventListener("error", function () {
                imgWrap.classList.add("no-img");
                imgWrap.textContent = "ยังไม่มีรูปภาพ";
            });
            imgWrap.appendChild(img);

            const h = document.createElement("h3");
            h.textContent = p.n;

            const area = document.createElement("p");
            area.className = "place-area";
            area.textContent = (p.t ? "ต." + p.t + " " : "") + "อ." + d;

            const desc = document.createElement("p");
            desc.textContent = p.d;

            const info = document.createElement("ul");
            info.className = "place-info";
            [["เวลา", p.hours], ["ค่าเข้าชม", p.fee]].forEach(function (row) {
                if (!row[1]) return;
                const li = document.createElement("li");
                const b = document.createElement("strong");
                b.textContent = row[0] + ": ";
                li.appendChild(b);
                li.appendChild(document.createTextNode(row[1]));
                info.appendChild(li);
            });

            const tips = document.createElement("ul");
            tips.className = "place-tips";
            (p.tips || []).forEach(function (tip) {
                const li = document.createElement("li");
                li.textContent = tip;
                tips.appendChild(li);
            });

            const actions = document.createElement("div");
            actions.className = "place-actions";

            const showBtn = document.createElement("button");
            showBtn.type = "button";
            showBtn.textContent = "ดูแผนที่";
            showBtn.addEventListener("click", function () {
                setMap(q, 15);
                statusEl.textContent = "แสดงตำแหน่ง: " + p.n;
                mapFrame.scrollIntoView({ behavior: "smooth", block: "center" });
            });

            const link = document.createElement("a");
            link.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
            link.target = "_blank";
            link.rel = "noopener";
            link.textContent = "เปิด Google Maps";

            actions.appendChild(showBtn);
            actions.appendChild(link);

            item.appendChild(imgWrap);
            item.appendChild(h);
            item.appendChild(area);
            if (p.d) item.appendChild(desc);
            item.appendChild(info);
            if (tips.children.length) {
                const th = document.createElement("p");
                th.className = "place-tips-title";
                th.textContent = "ข้อควรรู้";
                item.appendChild(th);
                item.appendChild(tips);
            }
            item.appendChild(actions);
            resultsBox.appendChild(item);
        });
    }

    function search() {
        const kw = keywordInput.value.trim();
        const area = areaText();
        const query = (kw ? kw + " " : "ที่เที่ยว ") + area;
        const zoom = tambonSelect.value ? 14 : (districtSelect.value ? 12 : 9);

        setMap(query, zoom);
        statusEl.textContent = "ผลการค้นหา: " + query;
        updateChips();
        renderPlaces();
    }

    districtSelect.addEventListener("change", function () {
        tambonSelect.innerHTML = '<option value="">-- ทุกตำบล --</option>';
        const d = districtSelect.value;

        if (d) {
            DATA[d].tambons.forEach(function (t) {
                const opt = document.createElement("option");
                opt.value = t;
                opt.textContent = "ต." + t;
                tambonSelect.appendChild(opt);
            });
            tambonSelect.disabled = false;
        } else {
            tambonSelect.disabled = true;
        }
        search();
    });

    tambonSelect.addEventListener("change", search);

    searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        search();
    });

    openMapLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(PROVINCE);
});

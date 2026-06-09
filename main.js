const masala1 = document.querySelector(".masala1");
const masala2 = document.querySelector(".masala2");
const masala3 = document.querySelector(".masala3");
const masala4 = document.querySelector(".masala4");
const masala5 = document.querySelector(".masala5");
const masala6 = document.querySelector(".masala6");
const masala7 = document.querySelector(".masala7");
const masala8 = document.querySelector(".masala8");
const masala9 = document.querySelector(".masala9");
const masala10 = document.querySelector(".masala10");
const masala11 = document.querySelector(".masala11");
const masala12 = document.querySelector(".masala12");
const masala13 = document.querySelector(".masala13");
const masala14 = document.querySelector(".masala14");
const masala15 = document.querySelector(".masala15");
const masala16 = document.querySelector(".masala16");
const masala17 = document.querySelector(".masala17");
const masala18 = document.querySelector(".masala18");
const masala19 = document.querySelector(".masala19");
const masala20 = document.querySelector(".masala20");




// If-Else va String Metodlariga Oid Masalalar:
// 1) Foydalanuvchidan ism so‘rab, agar ism admin bo‘lsa, "Xush kelibsiz, administrator!" aks holda "Xush kelibsiz, foydalanuvchi!" deb chiqaruvchi dastur yozing.

masala1.addEventListener("click", () => {
    let ism1 = prompt("Username");

    if (ism1.includes("admin")) {
        alert("Xush kelibsiz, administrator!");
    } else {
        alert(`Xush kelibsiz foydalanuvchi: ${ism1}`);
    }
});

// 2) Foydalanuvchidan parol so‘rab, parol uzunligi kamida 8 ta belgidan iborat bo‘lsa va raqam ham aralashsagina  "Parol qabul qilindi", aks holda "Parol juda sodda" deb chiqaring.

masala2.addEventListener("click", () => {
    let parol2 = prompt("Parolni kiriting:");
    if (parol2 && parol2.length >= 8 && /\d/.test(parol2)) {
        alert("Parol mos keldi")
    } else {
        alert("parol juda sodda")
    }
})

// 3) Foydalanuvchi email manzilini kiritsa, agar @ va . belgilar mavjud bo‘lsa "Email to‘g‘ri", aks holda "Email noto‘g‘ri" deb chiqaring.

masala3.addEventListener("click", () => {
    let email3 = prompt("Email adressingizni kiriting");
    if (email3.includes("@gmail.com")) {
        alert("Email to'g'ri");
    } else {
        alert("Email xato");
    }
});

// 4) Foydalanuvchidan matn va so‘z so‘rab, agar matn ichida so‘z mavjud bo‘lsa "Topildi", aks holda "Topilmadi" deb chiqaruvchi dastur tuzing.

masala4.addEventListener("click", () => {
    let matn4 = prompt("Matn yoki so'z kiriting")
    if (matn4.trim()) {
        alert("Topildi")
    } else {
        alert("topilmadi")
    }
});

// 5) Foydalanuvchidan soatni so‘rab, agar soat 6-12 oralig‘ida bo‘lsa "Xayrli tong", 12-18 oralig‘ida "Xayrli kun", 18-24 oralig‘ida "Xayrli kech" deb chiqaring, aks holda "Noto‘g‘ri soat" deb xabar bering.

masala5.addEventListener("click", () => {
    let soat5 = prompt("Saotni kiriting")
    if (soat5 >= 6 && soat5 <= 12) {
        alert("Xayrli tong")
    } else if (soat5 >= 12 && soat5 <= 18) {
        alert("Xayrli kun")
    } else if (soat5 >= 18 && soat5 <= 24) {
        alert("Xayrli kech")
    } else {
        alert("Noto'g'ri")
    }
})

// 6) Foydalanuvchidan matn so‘rab, agar matn uzunligi kamida 3 belgidan iborat bo‘lsa, uchinchi harfni chiqaring, aks holda "Matn juda qisqa" deb xabar bering.

masala6.addEventListener("click", () => {
    let matn6 = prompt("Matn kiriting:")
    if (matn6.length >= 4) {
        let matn61 = matn6.charAt("3")
        alert(`Matnni uchinchi harfi ${matn61}`)
    } else {
        alert("Matn juda qisqa")
    }
})

// 7) Foydalanuvchidan raqamli matn so‘rab, agar matn faqat raqamlardan iborat bo‘lsa, raqamlarni teskari tartibda chiqarish, aks holda "Noto‘g‘ri kirish" deb xabar bering.

masala7.addEventListener("click", () => {
    let matn7 = prompt("Foydalanuvchi: Faqat raqamlardan iborat matn kiriting:");
    if (matn7 && /^\d+$/.test(matn7)) {
        let teskariMatn = matn7.split("").reverse().join("");
        alert(`Teskari tartibda: ${teskariMatn}`);
    } else {
        alert("Noto‘g‘ri kirish");
    }
});

// 8) Foydalanuvchidan tug‘ilgan yilini so‘rab, agar yil 2000 yildan katta yoki teng bo‘lsa "Yosh foydalanuvchi", aks holda "Kattaroq foydalanuvchi" deb chiqarish.

masala8.addEventListener("click", () => {
    let yil = prompt("Tug'ilgan yilingizni kiriting.")
    if (yil >= 2000) {
        alert("Yosh foydalanuvchi")
    } else {
        alert("Kattaroq foydalanuvchi")
    }
})

// 9) Foydalanuvchidan matn so‘rab, agar matnda faqat kichik harflar bo‘lsa, uni katta harflarga o‘zgartiring, aks holda kichik harflarga o‘zgartiring.

masala9.addEventListener("click", () => {
    let matn9 = prompt("Matn kiriting")
    if (matn9.toLocaleLowerCase()) {
        let kattamatn = matn9.toLocaleUpperCase()
        alert(`${kattamatn}`)
    } else {
        let kichikmatn = matn9.toLocaleLowerCase()
        alert(`${kichikmatn}`)
    }
})

// 10) Foydalanuvchidan telefon raqamini so‘rab, agar raqam uzunligi 10 ta bo‘lsa va faqat raqamlardan iborat bo‘lsa "Telefon raqami to‘g‘ri", aks holda "Telefon raqami noto‘g‘ri" deb chiqaring.

masala10.addEventListener("click", () => {
    let telnumber = prompt("Telefon raqamingizni kiriting.")
    if (telnumber.length >= 10 && telnumber.match(/[0-9]/g)) {
        alert("Telefon raqam to'g'ri")
    } else {
        alert("Telefon raqam noto'g'ri ")
    }
})

// 11)  Foydalanuvchidan so‘z yoki ibora so‘rab, agar u palindrom bo‘lsa "Palindrom", aks holda "Palindrom emas" deb xabar bering.

masala11.addEventListener("click", () => {
    let ibora11 = prompt("Omonim so'z kiriting")
    if (ibora11 == ibora11.split("").reverse().join("")) {
        alert(`Omonim`)
    } else {
        alert("Omonim emas")
    }
})

// 12)  Foydalanuvchidan matn so‘rab, agar birinchi va oxirgi harflar bir xil bo‘lsa "Bir xil harf", aks holda "Harflar farq qiladi" deb chiqaring.

masala12.addEventListener("click", () => {
    let soz12 = prompt("So'z kiriting")

    if (soz12.charAt(0) === soz12.charAt(soz12.length - 1)) {
        alert("Bir xil harf")
    } else {
        alert("Harflar farq qiladi")
    }
})

// 13) Foydalanuvchidan URL so‘rab, agar http:// yoki https:// bilan boshlansa "URL to‘g‘ri", aks holda "URL noto‘g‘ri" deb xabar bering.

masala13.addEventListener("click", () => {
    let url13 = prompt("URL kiriting")
    if (url13.includes("http://") || url13.includes("https://")) {
        alert("URL to'g'ri")
    } else {
        alert("URL noto'g'ri")
    }
})

// 14) Foydalanuvchidan matn so‘rab, agar matn faqat harflardan iborat bo‘lsa, harflarni alohida chiqarish, aks holda "Noto‘g‘ri matn" deb chiqaring.

masala14.addEventListener("click", () => {
    let matn14 = prompt("Kamroq matn kiriting")
    if (matn14.trim()) {
        let ajratish = matn14.split("")
        alert(`${ajratish}`)
    } else {
        alert("Noto'g'ri matn")
    }
})

// 15) Foydalanuvchidan so‘z so‘rab, agar so‘z uzunligi 5 ta belgidan oshsa "Katta so‘z", aks holda "Kichik so‘z" deb chiqarish.

masala15.addEventListener("click", () => {
    let soz15 = prompt("So'z kiriting")
    if (soz15.length >= 5) {
        alert("Katta so'z")
    } else {
        alert("kichik so'z")
    }
})

// 16) Foydalanuvchidan matn so‘rab, agar matnda katta harf bo‘lsa, birinchi katta harfni chiqarish, aks holda "Katta harf yo‘q" deb xabar bering.

masala16.addEventListener("click", () => {
    let matn16 = prompt("Matn kiriting")
    if (matn16 === matn16.toString()) {
        let kattasoz = matn16.charAt(0)
        alert(kattasoz)
    } else {
        alert("Katta so'z yo'q")
    }
})

// 17) Foydalanuvchidan FIO (Familiya, Ism, Otasining ismi) so‘rab, agar har bir qism bosh harf bilan boshlansa "To‘g‘ri FIO", aks holda "Noto‘g‘ri FIO" deb chiqaring.

masala17.addEventListener("click", () => {
    let ism17 = prompt("Ismingiz")
    let familya17 = prompt("Familyangizni kiriting")
    let sharf17 = prompt("Sharfingizni kiriting(Ochestvani)")
    if (ism17.charAt(0).match(/[A-Z]/g) && familya17.charAt(0).match(/[A-Z]/g) && sharf17.charAt(0).match(/[A-Z]/g)) {
        alert("To'g'ri FIO")
    } else {
        alert("Noto'g'ri FIO")
    }
})

// 18) Foydalanuvchidan matn so‘rab, agar matn kamida ikki so‘zdan iborat bo‘lsa, so‘zlarni teskari tartibda chiqarish, aks holda "Kam so‘zli matn" deb xabar bering.

masala18.addEventListener("click", () => {
    let matn18 = prompt("Matn kiriting")
    if (matn18.length >= 2 && matn18.split("").reverse().join("")) {
        let teskari = matn18.split("").reverse().join("")
        alert(`${teskari}`)
    } else {
        alert("Kam so'zli matn")
    }
})

// 19) Foydalanuvchidan URL so‘rab, agar URL parametrlarga ega bo‘lsa, parametrlarni ajratib chiqarish, aks holda "Parametrlar yo‘q" deb chiqaring.

masala19.addEventListener("click", () => {
    let url194 = prompt("URL kiriting")
    if (url194.includes("http://") || url194.includes("https://")) {
        alert("Parametrlari bor")
    } else {
        alert("Parametrlari yo'q")
    }
})

// 20) Foydalanuvchidan matn so‘rab, agar matnda harflar va raqamlar aralash bo‘lsa, "Miksa to‘g‘ri", aks holda "Miksa noto‘g‘ri" deb xabar bering.

masala20.addEventListener("click", () => {
    let matn20 = prompt("Matn kiriting")
    if (matn20.match(/[a-z]/g) && matn20.match(/[0-9]/g)) {
        alert("Aralash matn")
    } else {
        alert("Aralash emas")
    }
})

///

// let Salohiddin = "salohiddin";

// console.log(Salohiddin.charAt(0));

// console.log(Salohiddin.concat(" ", "Islomjonov"));

// // console.log(Salohiddin);

// if (Salohiddin.includes("@") && Salohiddin.includes(".")) {
//   console.log("To'g'ri");
// } else {
//   console.log("notog'ri");
// }

// console.log(Salohiddin.slice(2, 5));

// console.log(Salohiddin.toLocaleLowerCase());
// console.log(Salohiddin.toLocaleUpperCase());

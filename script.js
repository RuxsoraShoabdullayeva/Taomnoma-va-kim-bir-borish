// const h1 = document.getElementById("text");
// let son1 = +prompt("Birinchi sonni kiriting");
// let son2 = +prompt("Ikkinchi sonni kiriting");

// if (son1 > son2) {
//   h1.textContent = "Birinchi son katta";
// } else if (son2 > son1) {
//   h1.textContent = "Ikkinchi son katta";
// } else {
//   h1.textContent = "Ikkala son o‘zaro teng";
// }

let list = document.querySelector(".list");
let item1 = document.querySelector(".item1");
let item2 = document.querySelector(".item2");
let item3 = document.querySelector(".item3");
let item4 = document.querySelector(".item4");


function changeMenu() {

        let menuNum = +prompt("Qaysi taomni o'zgartirmoqchisz:");

        
        switch (menuNum) {
          case 1:
            let newFood1 = prompt("Birinchi taomni o'zgartiring");
            item1.textContent = newFood1;
            break
            case 2:
              let newFood2 = prompt("Ikkinchi taomni o'zgartiring");
              item2.textContent = newFood2;
              break
              case 3:
                let newFood3 = prompt("Uchinchi taomni o'zgartiring");
                item3.textContent = newFood3;
                break
                case 4:
                  let newFood4 = prompt("Tortinchi taomni o'zgartiring");
                  item4.textContent = newFood4;
                break                
       }


      
    }


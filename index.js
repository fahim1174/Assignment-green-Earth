// no. 1
const loadcards = () => {
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => displaycards(data.plants));
};

// no. 2
const loadCategories = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => displayCategories(data.categories));
};

// // no. 3
// const cardcontainner = document.getElementById("card-containner");
// const Yourcartcontainner = document.getElementById("Yourcart-containner");

// let Addcart = [];

// no. 2
const displayCategories = (Categori) => {
  const Categoriesdiv = document.getElementById("Categories-div");
  Categoriesdiv.innerHTML = "";
  for (let cat of Categori) {
    const catdiv = document.createElement("div");
    catdiv.innerHTML = `
            <h3 id = "category-btn-${cat.category_name}" class=" p-2 rounded-lg hover:bg-[#15803D] hover:text-white">${cat.category_name}</h3>
  `;
    Categoriesdiv.appendChild(catdiv);
  }
};
loadCategories();

// no.1
const displaycards = (cards) => {
  const cardcontainner = document.getElementById("card-containner");
  cardcontainner.innerHTML = "";

  for (let card of cards) {
    const carddiv = document.createElement("div");
    carddiv.innerHTML = `
       <div id = ${card.id} class="p-2 shadow-lg space-y-3 bg-white rounded-lg h-full flex flex-col justify-between">
          <div>
            <img src="${card.image}" >
          </div>

          <div>
            <h1 class="text-xl font-semibold">${card.name} </h1>
            <p class="text-gray-600">${card.description}</p>
          </div>

          <div class="flex justify-between items-center">
            <button class="px-3 rounded-xl text-green-700 bg-[#dcfce7]">${card.category}</button>
            <div><i class="fa-solid fa-bangladeshi-taka-sign"></i><span class="font-semibold text-xl">${card.price}</span></div>
          </div>

          <div  class="bg-[#15803d] text-center p-2 rounded-4xl">
            <button>Add To Cart</button>
          </div>

        </div>
  `;
    cardcontainner.appendChild(carddiv);
  }
};

// no. 3
// cardcontainner.addEventListener("click", (e) => {
//   if (e.target.innerText === "Add To Cart") {
//     handlecart(e);
//   }
// });
// const handlecart = (e) => {
//   const title =
//     e.target.parentNode.parentNode.children[1].children[0].innerText;
//   const id = e.target.parentNode.parentNode.id;

//   Addcart.push({
//     title,
//     id,
//   });
//   showcart(Addcart);
//   console.log(Addcart);
// };
// const showcart = (Addcart) => {
//   Addcart.forEach((cart) => {
//     Yourcartcontainner.innerHTML = ""
//     Yourcartcontainner.innerHTML = `
//       <div>
// <h1>${cart.title}</h1>
//       </div>
//       `;
//   });
// };

loadcards();

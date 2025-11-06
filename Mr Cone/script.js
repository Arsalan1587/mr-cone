
// // Your web app's Firebase configuration

// const firebaseConfig = {

//   apiKey: "AIzaSyDj8W6qw4bICV1QAow9CKWjkmb2wdrPAlQ",

//   authDomain: "mr-cone-489c9.firebaseapp.com",

//   projectId: "mr-cone-489c9",

//   storageBucket: "mr-cone-489c9.firebasestorage.app",

//   messagingSenderId: "568539420977",

//   appId: "1:568539420977:web:9fc5aa0c8f2bf61f1df810"

// };


// // Initialize Firebase

// const app = initializeApp(firebaseConfig);


// var auth = firebase.auth()
// var database = firebase.database()

// console.log(database);

// function signup() {
//   var nameInput = document.getElementById("name");
//   var emailInput = document.getElementById("email");
//   var passwordInput = document.getElementById("password");

//   auth.createUserWithEmailAndPassword(emailInput.value, passwordInput.value).then(function (response) {
//       console.log(response);
//       Swal.fire({
//         title: "Sign Up Succsessfully!",
//         icon: "success",
//       });
//     })
//     .catch(function (error) {
//        Swal.fire({
//         title: "Something Went Wrong!",
//         icon: "error",
//       });
//     });
// }

// // auth.createWthEmailAndPassword(emailInput.value,passwordInput.value).then

// // Login user

// function signin() {
//   var emailInput = document.getElementById("email");
//   var passwordInput = document.getElementById("password");

//   auth.signInWithEmailAndPassword(emailInput.value, passwordInput.value).then(function (response) {
//       console.log(response);
//       var user_uid = response.user.id;
//       Swal.fire({
//         title: "Sign In Succsessfully!",
//         icon: "success",
//       });
//     })
//    .catch(function (error) {
//        Swal.fire({
//         title: "Something Went Wrong!",
//         icon: "error",
//       });
//     });
// }

// // login with google

// function login(){
//   var provider = new firebase.auth.GoogleAuthProvider();

//   firebase.auth().signInWithPopup(provider).then(function(response){
//        Swal.fire({
//         title: "Sign In Succsessfully!",
//         icon: "success",
//       });
//     })
//   .catch(function(error){
//     console.log(error);
    
//   })
// }

// function saveData(){
//   var name = document.getElementById("name")
//   var email = document.getElementById("email")
//   var password = document.getElementById("password")

//   var userObj = {
//     userName:name.value,
//     userEmail:email.value,
//     userPassword:password.value,
//   };

// var saveData = database.ref('users').push(userObj)

// console.log(saveData);
// }


window.addEventListener("load", function () {
  var loader = document.getElementById("loader");

  if (sessionStorage.getItem("visited")) {
    loader.classList.add("hidden");
  } else {
    setTimeout(function () {
      loader.classList.add("hidden");
      sessionStorage.setItem("visited", "true");
    }, 1000);
  }
});

setTimeout(function () {
  alert(" Welcome to Mr Cone Food Center! Taste happiness today!");
}, 5000);

var dishes = [
  { name: "Fajita Pizza", price: 850, img:"https://static.tossdown.com/images/4ba0072d-8195-43a4-ba18-de296e6283f9.webp" },
  { name: "Malai Tikka Pizza", price: 900, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxS6Yw7rFtvHtL7iZR77Y8LhZ7u4OjM6SEGw&s" },
  { name: "Pepperoni Pizza", price: 950, img: "https://assets-us-01.kc-usercontent.com/4353bced-f940-00d0-8c6e-13a0a4a7f5c2/2ac60829-5178-4a6e-80cf-6ca43d862cee/Quick-and-Easy-Pepperoni-Pizza-700x700.jpeg?w=1280&auto=format" },
  { name: "Cheese Lover Pizza", price: 880, img: "https://images.deliveryhero.io/image/fd-pk/LH/c3vc-listing.jpg" },
  { name: "Chicken Tikka Pizza", price: 890, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHymx4Nht9zWLRRNyAHnoMDYk5Ei18hc8aVw&s" },
  { name: "Smoky BBQ Pizza", price: 930, img: "https://www.allrecipes.com/thmb/qZ7LKGV1_RYDCgYGSgfMn40nmks=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-24878-bbq-chicken-pizza-beauty-4x3-39cd80585ad04941914dca4bd82eae3d.jpg" },
  { name: "Chicken Boti", price: 400, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH99Jh17v_tcgXx6hd38JWiBNfSyL2Ji0vwg&s" },
  { name: "Beef Seekh Kabab", price: 450, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaoVzAoNFCYoh5fc_ImZ8ONGc7uYj835_RlA&s" },
  { name: "Reshmi Kabab", price: 420, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwYMMi5NfsejSvasZ6tPW7tbmOKptQmkd_tg&s" },
  { name: "Chicken Tikka Leg", price: 380, img: "https://i.ytimg.com/vi/4pdul_dURpw/sddefault.jpg" },
  { name: "Chicken Karahi", price: 950, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3925dx-rFs5c4jwPBtVIDJG__4QsSqoddRQ&s" },
  { name: "Mutton Karahi", price: 1400, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7fBc-HjcmeZLysfI1Dyp2zBFBnUtgu6dAfQ&s" },
  { name: "Chicken Biryani", price: 300, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwaF6-1Auf1DuOXo9FhalxTrx1j-BnkoOu4A&s" },
  { name: "Beef Nihari", price: 500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdbnoYVebwoEh79Qh4Q-a7EQEJX75edMoK5A&s" },
  { name: "Haleem", price: 350, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXwyOTIThjBywamP_BYleKf2z-62gjEznvVQ&s" },
  { name: "Chicken Handi", price: 950, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDmWsOjcZsLFrzlg2YdD4DLBwaHomp1wrLvw&s" },
  { name: "Chicken Alfredo Pasta", price: 600, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9EOLX18H4wqraKD3YKo4AXhZxVjFZr3AdMg&s" },
  { name: "Lasagna", price: 650, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmR7ltcXfDUjQl0w1ZF8y6TgQptFryLqG9Iw&s" },
  { name: "Zinger Burger", price: 350, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIVKAtfPyWfjQ0w2recJI5NCOhFOHR-nTqpg&s" },
  { name: "Beef Burger", price: 380, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIm0lP914642wllTMZA1t9eMvHAcWX0vBHlw&s" },
  { name: "Club Sandwich", price: 300, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfVnVChbaixLmZEptZzMRGqkthPeSpsXb8Yg&s" },
  { name: "Loaded Fries", price: 280, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHUMWTRIItFIYR2bYqOZcScx-FXqkE-SzCcw&s" },
  { name: "Crispy Fried Chicken", price: 400, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpiv8c8xDUB2De-k9lciBpMuxX3XtJwg0c9w&s" },
  { name: "Chocolate Ice Cream", price: 200, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN6Pr8kEAjYSpbrx9t-sgiE3P0qzSbAZWoRg&s" },
  { name: "Strawberry Ice Cream", price: 180, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZeVAZLdAfBoqXsAeji3joGntzOGnXMtucSQ&s" },
  { name: "Vanilla Ice Cream", price: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdzFjPYKY88uh04qLKZHPz0i_fxmO3nF1EZg&s" },
  { name: "Nutella Waffle", price: 450, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvvDYMvOa1E2OTdwYxw3qc49YvAqgPu4seZQ&s" },
  { name: "Oreo Waffle", price: 480, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUGv8O8EI8vafgbMW6QpBenPAIe-3Ccp-p7w&s" },
  { name: "Pancake Stack", price: 350, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6aEERaw7cFOhG-LGcEQu8x3Cyug05aAJcHw&s" },
  { name: "Oreo Shake", price: 300, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1bDK2oaEb1Q-v7BGR5IBrTSHrt9gOCna8pw&s" },
  { name: "KitKat Shake", price: 320, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYr1tOSJZ6AEIU1MTWYTGr7k_tFeAk3tXSIw&s" },
  { name: "Cold Coffee", price: 250, img: "https://www.heinens.com/content/uploads/2022/05/Mocha-Iced-Coffee-with-Vanilla-Cold-Foam-800x550-1.jpg" },
  { name: "Mint Margarita", price: 180, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6FQgBLUMFKh5py-OAEj7M6jaDLsIN-QBFVA&s" },
  { name: "Pina Colada", price: 250, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmaRDj4NWxOD5R5lM5ZhOLzD5_QvmWa_uJLA&s" },
  { name: "Blue Lagoon", price: 230, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBcyfKlgNHAbl4xzqSB0jAGFeDacCCaVXi-Q&s" },
  { name: "Water Bottle", price: 80, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdHmITTtOKwU3pj2P4ZNNH2vcWdb4NsulDbg&s" },
  { name: "Chocolate Lava Cake", price: 400, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnC1db0UIAdAK45DJ2Qo8-lIFQiyOpKDOoiw&s" },
  { name: "Brownie with Ice Cream", price: 450, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRARMU_adz7P-BiGscpf4GKVyFicC_wek9pxw&s" },
  { name: "Donut Platter", price: 300, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIke3_dYOyt5eBofcK8zSz0WHwtby57oKvuA&s" },
  { name: "Cupcake Box", price: 380, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUJHDTjEvvjHMJ3sRjgDjmo0xxBNP0wpwfiA&s" },
  { name: "Apple Pie", price: 420, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShGvV_1zfnQCiMnjXk7by4zrlZKJQw1yvBIg&s" },
  { name: "Cheesecake Slice", price: 400, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV-eKvuHz9AGmLwYXl8jLFf5Ve25cCZ4aAjA&s" },
  { name: "Roti", price: 25, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW0CIFOdY0EZpLmfFhkNcJB_kD-_exwNFWKQ&s" },
  { name: "Pori Paratha", price: 40, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx2HujG-NVSPEaVdwVIJ7dKiYmxpVCagQ_eg&s" },
  { name: "Chapati", price: 20, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7IkXui-j9qiSgeWWkXWakw-eUFtS7bPITLw&s" },
  { name: "Pakola", price: 225, img: "https://pakola.com.pk/cdn/shop/products/8964000662007-PET_1_fb6cf3cc-9f5a-4da2-99cc-e960e61cd43f.jpg?v=1650957381" },
  { name: "Fizz up", price: 190, img: "https://colanext.com/cnws/wp-content/uploads/2017/12/Cn1-2.png" },
  { name: "String", price: 100, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrkR09N-_Fi-09lxD-p0rM5fEYsQocMzp4Eg&s" }
];

var dishContainer = document.getElementById("dishContainer");

if (dishContainer) {
  var html = "";
  for (var i = 0; i < dishes.length; i++) {
    var d = dishes[i];
    html +=
      '<div class="col-md-3 col-sm-6 dish-card">' +
      '<div class="card h-100 shadow-sm">' +
      '<img src="' + d.img + '" class="card-img-top" alt="' + d.name + '">' +
      '<div class="card-body text-center">' +
      '<h5 class="card-title">' + d.name + '</h5>' +
      '<p class="text-danger fw-bold">Rs ' + d.price + '</p>' +
      '<button class="btn btn-primary" onclick="addToCart(\'' + d.name + '\',' + d.price + ')">Add to Cart</button>' +
      '</div></div></div>';
  }
  dishContainer.innerHTML = html;
}

function filterDishes() {
  var input = document.getElementById("searchInput").value.toLowerCase();
  var cards = document.getElementsByClassName("dish-card");
  for (var i = 0; i < cards.length; i++) {
    var title = cards[i].getElementsByClassName("card-title")[0].textContent.toLowerCase();
    cards[i].style.display = title.indexOf(input) !== -1 ? "block" : "none";
  }
}

var cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price) {
  var exists = false;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {
      cart[i].quantity++;
      exists = true;
      break;
    }
  }
  if (!exists) {
    cart.push({ name: name, price: price, quantity: 1 });
  }
  saveCart();
  updateCartCount();
  alert(name + " added to cart!");
}

function updateCartCount() {
  var badge = document.getElementById("cartCount");
  if (!badge) return;
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total += cart[i].quantity;
  }
  badge.textContent = total;
}

function loadCart() {
  var tbody = document.getElementById("cartItems");
  var totalBox = document.getElementById("cartTotal");
  if (!tbody || !totalBox) return;

  tbody.innerHTML = "";
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var itemTotal = cart[i].price * cart[i].quantity;
    total += itemTotal;
    tbody.innerHTML +=
      "<tr><td>" + cart[i].name + "</td><td>Rs " + cart[i].price + "</td>" +
      "<td>" +
      '<button class="btn btn-sm btn-outline-secondary" onclick="changeQty(' + i + ', -1)">−</button>' +
      '<span class="mx-2">' + cart[i].quantity + '</span>' +
      '<button class="btn btn-sm btn-outline-secondary" onclick="changeQty(' + i + ', 1)">+</button>' +
      "</td><td>Rs " + itemTotal + "</td>" +
      '<td><button class="btn btn-sm btn-danger" onclick="removeItem(' + i + ')">Remove</button></td></tr>';
  }
  totalBox.textContent = "Total: Rs " + total;
}

function changeQty(i, delta) {
  cart[i].quantity += delta;
  if (cart[i].quantity <= 0) cart.splice(i, 1);
  saveCart();
  loadCart();
  updateCartCount();
}

function removeItem(i) {
  cart.splice(i, 1);
  saveCart();
  loadCart();
  updateCartCount();
}

document

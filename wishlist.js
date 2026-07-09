const wishlistItems = document.getElementById("wishlistItems");

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function displayWishlist(){

    if(wishlist.length === 0){

        wishlistItems.innerHTML = `
        <h3>Your wishlist is empty.</h3>
        `;

        return;
    }

    wishlistItems.innerHTML="";

    wishlist.forEach((item,index)=>{

        wishlistItems.innerHTML += `

        <div class="cart-item">

            <div>

                <h3>${item.name}</h3>

                <p>${item.category}</p>

                <h4>₹${item.price}</h4>

            </div>

            <button onclick="removeWishlist(${index})">

                Remove

            </button>

        </div>

        `;

    });

}

function removeWishlist(index){

    wishlist.splice(index,1);

    localStorage.setItem("wishlist",JSON.stringify(wishlist));

    displayWishlist();

}

displayWishlist();
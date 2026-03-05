const listProduct = [
    { id: 1, name: "Syltherine", description: "Stylish cafe chair", price: 2500000, oldPrice: 3500000, isNew: false, image: "product-1.jpg" },
    { id: 2, name: "Leviosa", description: "Stylish cafe chair", price: 2500000, oldPrice: null, isNew: false, image: "product-2.jpg" },
    { id: 3, name: "Lolito", description: "Luxury big sofa", price: 7000000, oldPrice: 14000000, isNew: false, image: "product-3.jpg" },
    { id: 4, name: "Respira", description: "Outdoor bar table and stool", price: 500000, oldPrice: null, isNew: true, image: "product-4.jpg" },
    { id: 5, name: "Grifo", description: "Night lamp", price: 1500000, oldPrice: null, isNew: false, image: "product-5.jpg" },
    { id: 6, name: "Muggo", description: "Small mug", price: 150000, oldPrice: null, isNew: true, image: "product-6.jpg" },
    { id: 7, name: "Pingky", description: "Cute bed set", price: 7000000, oldPrice: 10000000, isNew: false, image: "product-7.jpg" },
    { id: 8, name: "Potty", description: "Minimalist flower pot", price: 500000, oldPrice: null, isNew: true, image: "product-8.jpg" },
    { id: 9, name: "Ardila", description: "Wooden chair", price: 1800000, oldPrice: 2200000, isNew: false, image: "product-9.jpg" },
    { id: 10, name: "Baltsar", description: "Modern sofa", price: 9000000, oldPrice: null, isNew: false, image: "product-10.jpg" },
    { id: 11, name: "Crelia", description: "Office chair", price: 3200000, oldPrice: 4000000, isNew: true, image: "product-11.jpg" },
    { id: 12, name: "Drexon", description: "Dining table", price: 8500000, oldPrice: null, isNew: false, image: "product-12.jpg" },
    { id: 13, name: "Elvara", description: "Luxury armchair", price: 4500000, oldPrice: 6000000, isNew: false, image: "product-13.jpg" },
    { id: 14, name: "Furnix", description: "Bookshelf", price: 2700000, oldPrice: null, isNew: true, image: "product-14.jpg" },
    { id: 15, name: "Garnet", description: "Decor lamp", price: 1200000, oldPrice: 1500000, isNew: false, image: "product-15.jpg" },
    { id: 16, name: "Hovira", description: "Comfort sofa", price: 11000000, oldPrice: null, isNew: false, image: "product-16.jpg" },
    { id: 17, name: "Ivara", description: "Bed frame", price: 9500000, oldPrice: 12000000, isNew: true, image: "product-17.jpg" },
    { id: 18, name: "Jorvik", description: "Wooden desk", price: 5000000, oldPrice: null, isNew: false, image: "product-18.jpg" }]

const renderProducts = (products = []) => {

    const element = document.querySelector(".dsProduct");

    if(!element){
        return;
    }

    let totalString = ``;

    products.forEach((item) => {
        const discount = item.oldPrice - item.price;
        let discountPercentage = 0;
        if(discount>0){
            discountPercentage = (discount*100)/item.oldPrice;
            discountPercentage = Number(discountPercentage).toFixed(0);
        }
        const indexHTML = `
            <div class="product col-3 py-4 px-4">
                    <div class="productImage relative">
                        <div class="vienimg">
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5W9q_ZpKAhZ9sTbec9syl2gpzYSQCg9tS9A&s">
                        </div>
                        ${discount > 0 ? `<p class="m-0 productDiscount absolute">-${discountPercentage}%</p>` : ``}
                    </div>
                    <div class="productDes d-flex flex-column gap-y-2">
                        <p class="font-24 font-bold m-0">${item.name}</p>
                        <p class=" m-0">${item.description}</p>
                        <div class="d-flex items-center gap-x-3">
                            <p class="m-0 font-bold">${item.price}</p>
                            ${item.oldPrice ? `${item.oldPrice}` : ``}
                        </div>
                    </div>
                </div>
        `
        totalString+=indexHTML;
    })
    if(!totalString){
        element.innerHTML = `<p class = "text-align-center"><em>Không Có Phần Tử Nào!!</em></p>`
        return;
    }
    element.innerHTML = totalString;
}

const handleClick = (e) => {
    e.preventDefault();
    const input = document.querySelector("#form-search input");

    if(!input.value.trim()){
        renderProducts(listProduct);
        return;
    }
    const listProductsNew = listProduct.filter((item) => {
        return item.name.toLowerCase() === input.value.toLowerCase();
    })

    renderProducts(listProductsNew);

}

const form = document.querySelector("#form-search")
if(form){
    form.addEventListener('submit',handleClick)
}

renderProducts(listProduct);


// Contact


const formContact = document.querySelector(".Contact .ContactForm");

const handleSubmitFormContact = (e) => {
    e.preventDefault();

    const name = document.querySelector(".ContactForm input[name = 'name']").value
    const email = document.querySelector(".ContactForm input[name = 'email']").value
    const subject = document.querySelector(".ContactForm input[name = 'subject']").value
    const message = document.querySelector(".ContactForm input[name = 'message']").value

    if(name.trim() && email.trim() && subject.trim() && message.trim()){
        alert("Thank You,we'll contact you soon")
        formContact.reset();
    }else{
        alert("Trường dữ liệu không hợp lệ")
    }
}

if(formContact){
    formContact.addEventListener("submit",handleSubmitFormContact)
}

// End Contact
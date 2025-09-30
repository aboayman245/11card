let parent = document.querySelector(".parent");
let showphons = () => {
  phones.forEach((el, index) => {
    let card = `
<div class="card" style="width: 18rem">
        <img src="${el.imgurl}" class="card-img-top" alt="..." />
        <div class="card-body">
          <h5 class="card-title">${el.name}</h5>
          <p class="card-text"> price : ${el.price}
           $</p>
          <a href="#" class="btn btn-primary">التفاصيل</a>
        </div>
      </div>

`;
    parent.innerHTML += card;
  });
};
showphons();

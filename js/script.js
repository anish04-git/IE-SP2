const image = document.getElementById('myImage');
console.log(image);
const imgArray = ['../img/img3.jpeg', '../img/img4.webp', '../img/img5.jpg'];
let index = 0;

setInterval(() => {
    image.classList.add('fade-out');

    setTimeout(() => {
        index++;
        if(index >= imgArray.length) {
            index = 0;
        }
        image.src = imgArray[index];

        image.classList.remove('fade-out');
    }, 1000);

   
}, 2000);
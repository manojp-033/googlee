function Slider() {
    const carouselSlides = document.querySelectorAll(".slide");
    const btnprev = document.querySelector(".prev");
    const btnnext = document.querySelector(".next");
    const dotsSlide = document.querySelector(".dots-container");
    let currentSlide = 0;
    
    const activedot = function (slide) {
        document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));
        document.querySelector(`.dot[data-slide="${slide}"]`).classList.add('active');
    };
    activedot(currentSlide);
    const changeSlide = function (slides) {
        carouselSlides.forEach(
            (slide, index) =>
            (slide.style.transform = `translateX(${100 *( index - slides)}%)`)
        );
    };
    changeSlide(currentSlide);
    btnnext.addEventListener("click",function(){
        currentSlide++;
        if(carouselSlides.length - 1 < currentSlide ) {
            currentSlide = 0;
        }
        changeSlide(currentSlide);
        activedot(currentSlide);
    });
    btnprev.addEventListener("click",function(){
        currentSlide--;
        if( 0 >= currentSlide){
            currentSlide = 0;
        }
        changeSlide(currentSlide);
        activedot(currentSlide);
    });

    dotsSlide.addEventListener('click',function (e) {
        if( e.target.classList.contains('dot')){
            const slide = e.target.dataset.slide;
            changeSlide(slide);
            activedot(slide);
        }
    });
};
Slider();   
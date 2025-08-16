let slides; 
let k = 0, maxSlides = 6;
let slideIndex = 0;
const slideTemplate = document.createElement('template');
slideTemplate.innerHTML = `
<to-do></to-do>
`;


const cTemplate = document.createElement('template');
cTemplate.innerHTML = `
<style>
#carouselContainer {
  border: 1px solid grey;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  height: 100px;
  min-width: 200px;
  padding-top: 10px;
  background-color: var(--theme-color1);
}

#slidesWrapper {
  position: relative;
  padding: 0px 50px;
  width: 90%;
}


#prev, #next {
  cursor: pointer;
  position: absolute;
  top: 50%;
  width: auto;
  margin-top: -22px;
  padding: 16px;
  color: var(--theme-color3);
  font-weight: bold;
  font-size: 18px;
  transition: 0.6s ease;
  border-radius: 0 3px 3px 0;
  user-select: none;
}

#dots {
  padding: 3px;
  display: flex;
}

.dot {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: 1px solid var(--theme-color3);
  margin: 3px;
}

.selected-dot {
  background-color: var(--theme-color3);
}

#next {
  right: 0;
  border-radius: 3px 0 0 3px;
}

#prev {
  left: 0;
  border-radius: 3px 0 0 3px;
}

#prev:hover, #next:hover {
  background-color: rgba(0,0,0,0.8);
}
</style>

<div id="carouselContainer">
  <div id="slidesWrapper">
    <div id="slides"></div>

    <a id="prev">&#10094;</a>
    <a id="next">&#10095;</a>
  </div>

  <div id="dots"></div>
</div>
`;

class MyCarosel extends HTMLElement 
{
  constructor()
  {
      super();
  }
  
  async connectedCallback() 
  {
    try {
      this.attachShadow({ mode: 'open' }); 
      const carouselClone = cTemplate.content.cloneNode(true);  
      this.shadowRoot.appendChild(carouselClone);

      const prev = this.shadowRoot.getElementById('prev');
      const next = this.shadowRoot.getElementById('next');
      prev.addEventListener('click', () => {
        slideIndex--;
        this.showSlide();
      });
      next.addEventListener('click', () => {
        slideIndex++;
        this.showSlide();
      });

    } catch (error) {
      console.log(error);   
    }
  }
  
  showSlide()
  {
    slides = this.shadowRoot.querySelectorAll('to-do');
    let dots = this.shadowRoot.querySelectorAll('.dot');
          
    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
      dots[i].classList.remove('selected-dot');
    }

    if (slideIndex >= slides.length) 
      slideIndex = 0;
    if (slideIndex < 0) 
      slideIndex = slides.length-1;
    slides[slideIndex].style.display = "block";
    dots[slideIndex].classList.add('selected-dot');
  }

  // updates the Carouse in LocalStorage
  updateCarousel(index, operation) 
  {  
    let carousel = JSON.parse(localStorage.getItem('carousel')) || [];
      if (operation == 'push')
      {
        if (index == 'max')
          {
            const storedFormData = JSON.parse(localStorage.getItem('tasksList')) || [];
            index = storedFormData.length;
            carousel.push(index);
          }
          else 
          {
            for (let i=0; i<carousel.length; i++)
            {
              if (carousel[i] == index)
              {
                return;       // dont add index if it is already in carousel 
              }
            }
            carousel.push(index);
          }
      }
      else if (operation == 'remove')
      {
        for (let i=0; i<carousel.length; i++){
              if (carousel[i] == index){
                  carousel.splice(i, 1);
              }
          }
      }
      localStorage.setItem('carousel', JSON.stringify(carousel));
  }

  // name it as createCarousel
  displayCarousel()
  {
      let carousel = JSON.parse(localStorage.getItem('carousel')) || [];
      this.shadowRoot.getElementById('slides').innerHTML = '';
      this.shadowRoot.getElementById('dots').innerHTML = '';

      let n = carousel.length;
      for (let i=1; i<=maxSlides && i <= n; i++){
          let e = document.createElement('to-do');
          e.id = carousel[n-i];
          this.shadowRoot.getElementById('slides').appendChild(e);

          let e1 = document.createElement('div');
          e1.classList.add('dot');
          e1.addEventListener('click', () => {
            slideIndex = i-1;
            this.showSlide();
          })
          this.shadowRoot.getElementById('dots').appendChild(e1);
      }
      if (carousel.length > 0){
        slideIndex = 0;
        this.showSlide();
      }
  }
}

customElements.define("my-carousel", MyCarosel);









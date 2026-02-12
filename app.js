//Menubar
let menubar = document.getElementById('menubar')
function openmenu(){
    menubar.style.display = 'block'
}
function closemenu(){
    menubar.style.display = 'none'
}

//Dropdown
let indropdown = document.getElementById('indropdown')
function dropdown(){
    if(indropdown.style.display == 'none'){
        indropdown.style.display = 'block'
    }
    else{
        indropdown.style.display = 'none'
    }
}

//Best Services data
let img = ['https://themewagon.github.io/jadoo/v1.0.0/assets/img/category/icon1.png' , 'https://themewagon.github.io/jadoo/v1.0.0/assets/img/category/icon2.png' , 'https://themewagon.github.io/jadoo/v1.0.0/assets/img/category/icon3.png' , 'https://themewagon.github.io/jadoo/v1.0.0/assets/img/category/icon4.png']
let title = ['Calculated Weather' , 'Best Flights' , 'Local Events' , 'Customization']
let text = ['Built Wicket longer admire do barton vanity itself do in it.' , 'Engrossed listening. Park gate sell they west hard for the.' , 'Barton vanity itself do in it. Preferd to men it engrossed listening.' , 'We deliver outsourced aviation services for military customers']
let bestservices = document.getElementById('bestservices')
for (let i = 0; i < img.length; i++) {
    bestservices.innerHTML += `
              <div  data-aos="fade-up"   data-aos-duration="2000" data-aos-anchor-placement="bottom-bottom" class=" relative   h-[300px] group ">
                <p  class=" absolute bottom-[55px] left-[20px] group-hover:bottom-[10px] group-hover:left-[-30px] -z-10 bg-[#d5654d] h-[70px] w-[70px] rounded-tl-[25px] rounded-br-[10px] duration-300"></p>
                <div class="z-10 bg-white w-[270px] h-[250px] rounded-[30px] flex flex-col justify-center items-center text-center hover:shadow-[0_0_25px_#cccbcb] duration-300 ease-in-out">
                <img src="${img[i]}" alt="icon1"/>
                <p class="text-[#14183e] font-[550] font-[Poppins] text-xl">${title[i]}</p>
                <p class="text-[#5e6282] font-[Poppins] font-[450] mt-2">${text[i]}</p>
            </div>
            </div>
    `
    
}

//Top Selling
let img2 = ['https://themewagon.github.io/jadoo/v1.0.0/assets/img/dest/dest1.jpg' , 'https://themewagon.github.io/jadoo/v1.0.0/assets/img/dest/dest2.jpg' , 'https://themewagon.github.io/jadoo/v1.0.0/assets/img/dest/dest3.jpg']
let loc = ['Rome Italy', 'London , UK' , 'Full Europe']
let k = ['$5.42k' , '$4.2k' , '$15k']
let days = [ '10 Days Trip' , '12 Days Trip' , '28 Days Trip']
let topselling = document.getElementById('topselling')
for (let j = 0; j < img2.length; j++) {
    topselling.innerHTML += `
         <div  data-aos="zoom-in"  data-aos-duration="2000" class=" bg-white overflow-hidden w-[340px]  lg:w-[380px] rounded-[25px] pb-5 shadow-[0_0_25px_#cccbcb]">
                <div class="overflow-hidden">
                  <img class="w-full hover:scale-[1.1] duration-300 ease-in-out " src="${img2[j]}" alt=""/>
                </div>
                <div class="flex justify-between px-3 items-center mt-4">
                    <p class="text-[#5e6282] font-[Poppins] font-[500] text-[1.1em] hover:text-[#f1a501] duration-300 ease-in-out" >${loc[j]}</p>
                    <p class="text-[#5e6282] font-[Poppins] font-[500] text-[1.1em]" >${k[j]}</p>
                </div>
                <p class="flex gap-3 items-center pl-3 mt-3"><img src="https://themewagon.github.io/jadoo/v1.0.0/assets/img/dest/navigation.svg" alt=""> <span class="text-[#5e6282] font-[Poppins] font-[500] text-[1.1em]">${days[j]}</span></p>
            </div>
    `
    
}

//stars
 let starimg = ['https://themewagon.github.io/jadoo/v1.0.0/assets/img/partner/1.png', 'https://themewagon.github.io/jadoo/v1.0.0/assets/img/partner/2.png' , 'https://themewagon.github.io/jadoo/v1.0.0/assets/img/partner/3.png' , 'https://themewagon.github.io/jadoo/v1.0.0/assets/img/partner/4.png' , 'https://themewagon.github.io/jadoo/v1.0.0/assets/img/partner/5.png']
 let stars = document.getElementById('stars')
 for (let s = 0; s < starimg.length; s++) {
    stars.innerHTML += `
            <div  data-aos="flip-left"   data-aos-duration="2000" class="bg-white hover:shadow-[0_0_20px_#cccbcb] duration-300 ease-in-out rounded-[20px] w-[160px] h-[60px] flex justify-center items-center"><img src="${starimg[s]}" alt=""/></div>

    `
    
 }

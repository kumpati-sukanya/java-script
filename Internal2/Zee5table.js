let footerData = {
    footerAbout : [
        "channels","About US","Help Center","Privacy Policy","Terms Of Use","Preference",
        "Do not share or sell my personal Information"
    ],
    footerContent :[
        {
            title : "Popular Tv shows",
            items : ["Mahabharath","Kahan ho Tum","Jansi ki Rani","Kumkum Bhagya","Kundali Bhagya",
                      "Bhagya Lakshmi","Meet","Annaporna","Indira","Korean Drama","Kids Tv Shows"]
        },
        {
            title : "Premium Movies",
            items : ["Raakshas","Saali Mohabbat","Game Changer","Tehran","Sankrantiki Vasthunam",
                    "Logout","Mrs","Aankhon ki Gustaakiyan","The Kerala Story","Article 370","Operation Vijra Shakti","Banda","RRR"]
        },
        {
            title : "Popular LIVE TV Shows",
            items : ["Zee News","Zee Tv HD","&HD","Zee Marathi HD"]
        },
        {
            title : "Popular Web Series",
            items : ["Ayyane Mane","Murshid","Gyaraah Gyaraah","Manorothangal","Andhar Maya","Seruppugal jaakirathai",
                    "Aindham Vedham","The Broke News","Black Widows","Duranga 2","Mithya","Taj","Sunflower","Tripling","Pitcher"]
        },
        {
            title : "Bollywood Top Celebrities",
            items : ["R Madhan","Vikrant Massey","Deepika Padukone","Salman Khan","Manoj Bhajpayee","Pankaj Tripathi",
                    "Vicky Kaushai","Sunny Deol","Neil Nithin Mukesh","Kirti Kulhari","Amitah Bachchan","kangana Ranaut","Rashmi Desai"]
        },
        {
            title : "Games & News",
            items : ["Blog","Web Series","ILT20 2025","Abu Bhabi Night Riders","Desert Vipers","Dubai Capitals","Galf Gaints",
                    "Mi Emirates","Sharja Warriors"]
        }
    ]
}

/*let theadData = ["Popular Tv Shows","Premium Movies","Popular LIVE TV Shows","Popular Web Series",
                "Bollywood Top Celebrities","Games & News"];
let theadtr = document.getElementById("theadtr");
let tbody =document.getElementById("tbody");

theadData.map(res=>theadtr.innerHTML += `<th>${res}</th>`);*/

let footerAbout = document.getElementById("footerAbout");
let title = document.getElementById("title");
footerData.footerAbout.map(about=>footerAbout.innerHTML += `<li>${about}</li>`);

let footerContent = document.getElementById("footerContent");
footerData.footerContent.map(content=>footerContent.innerHTML += `  <div>
                                                                        <h3>${content.title}</h3>
                                                                        <ul>${content.items.map(item=>`<li>${item}</li>`).join(" ")}</ul>
                                                                    </div`);

//footerData.footerContent.map(content=>content.items.map(items=>footerContent.innerHTML += `<li>${items}</li>`))

/*console.log("footerData",footerData);
console.log("Footer About",footerData.footerAbout);
console.log("footer Content",footerData.footerContent);*/

/*footerData.footerContent.map(res=>{
    console.log(res);
    console.log(res.title);
    console.log(res.items);
    res.items.map(items=>console.log(items));
})*/
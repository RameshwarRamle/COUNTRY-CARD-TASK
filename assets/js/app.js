cl = console.log;

const spinner = document.getElementById("spinner");
const countrycontainer = document.getElementById("countrycontainer");

const card = document.getElementById("card");


const BASE_URL = "https://restcountries.com";

const ALL_COUNTRIES_URL = "https://restcountries.com/v3.1/all?fields=name,cca2,flags,region,borders";



function togglespinner(flag) {
    if (flag) {
        spinner.classList.remove("d-none");
    } else {
        spinner.classList.add("d-none");
    }
}

function snackbar(title, icon){
    swal.fire({
        title,
        icon,
        timer:2000
    })
}



async function MAKEAPICALL(url, method, body) {
    togglespinner(true)
    try {
        let res = await fetch(url, {
            method: method,
            body: body ? JSON.stringify(body) : null,
            headers: {
                AUTH: "Token from LS",
                "Content-type": "application/json"
            }
        })
        let data = await res.json()

        if (!res.ok) {
            let err = res.error || res.message || "something went wrong"
            throw new Error(err);
        }

        return data;
    } finally {
        togglespinner(false)
    }
}

async function fetchallcountries() {
    try {

        let res = await MAKEAPICALL(ALL_COUNTRIES_URL, "GET", null)
        cl(res)
        createcards(res)
        snackbar(`Welcome! Start exploring the world map.`, "success")
    } catch (err) {
        snackbar(err.message, "error")
    }

}
fetchallcountries()



function createcards(arr){
    let result = arr.map((obj) =>{
        return `<div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-3 mt-3">
                <div class="card country-card" data-code="${obj.cca2}">
                    <div class="card-header">
                        <h2>${obj.name.common || obj.name.official}</h2>
                    </div>
                    <div class="card-body">
                        <img src="${obj.flags.png}"
                        class="card-img-top" 
                        loading="lazy" 
                        alt="${obj.flags.alt}"
                        title = "${obj.flags.alt}">
                        
                    </div>
                    <div class="card-footer">
                        <p>${obj.name.official}</p>
                    </div>
                </div>
                </div>`
    })

    countrycontainer.innerHTML = result.join("")
    attachCardClick()
}



function attachCardClick() {
    const cards = document.querySelectorAll(".country-card");

    cards.forEach(card => {
        card.addEventListener("click", () => {
            let code = card.getAttribute("data-code");
            window.location.href = `country.html?code=${code}`;
        })
    })
}

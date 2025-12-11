cl = console.log;

const spinner = document.getElementById("spinner");

const countrycontainer1 = document.getElementById("countrycontainer1");

const params = new URLSearchParams(window.location.search);

const code = params.get("code");

const single_country_url = `https://restcountries.com/v3.1/alpha/${code}`;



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


async function fetchsinglecountry() {
    try{
        let data = await MAKEAPICALL(single_country_url, "GET", null)
        showCountry(data[0])
    }catch(err){
        snackbar(err.message, "error")
    }
    
    
}



function showCountry(obj) {

    let borderlinks = "";
    if (obj.borders) {
        borderlinks = obj.borders.map(c => `<a href="country.html?code=${c}" class="btn btn-outline-primary btn-sm m-1">${c}</a>`).join("");
    } else {
        borderlinks = "<span>No Borders</span>";
    }


    let currencies1 = Object.values(obj.currencies).map(cur => {
        return `${cur.name} ${cur.symbol}`
    }).join(", ")


    countrycontainer1.innerHTML = `
        <div class="card">
            <div class="card-header">
                <h2>${obj.name.common || obj.name.official}</h2>
            </div>
            <div class="card-body">
                <div class=row>
                    <div class="col-md-12 mb-4">
                        <img 
                    src="${obj.flags.png}" 
                    class="card-img-top" 
                    loading="lazy"
                    alt="${obj.flags.alt}"
                    title="${obj.flags.alt}">
                    </div>

                    <div class="col-md-12">
                        <p><strong>Region:</strong> ${obj.region}</p>
                        <hr>
                        <p><strong>Capital:</strong> ${obj.capital}</p>
                        <hr>
                        <p><strong>Population:</strong> ${obj.population}</p>
                        <hr>
                        <p><strong>Languages:</strong> ${Object.values(obj.languages)}</p>
                        <hr>
                        <p><strong>Currensies:</strong> ${currencies1}</p>
                        <hr>
                        <p><strong>Maplink:</strong> <a href="${obj.maps.googleMaps}" target="_blank"> Open Map </a></p>
                        <hr>
                        <p><strong>Area:</strong> ${obj.area} km²</p>
                        <hr>
                        <p><strong>Borders:</strong> ${borderlinks}</p>
                        <hr>
                    </div>

                </div>
                
            </div>
        </div>
    `;
    snackbar(`Welcome to the country of !!! ${obj.name.common} !!!`, "success")
}


if (code) {
    fetchsinglecountry();
} else {
    countrycontainer1.innerHTML = "<h3>No Country Selected</h3>";
}
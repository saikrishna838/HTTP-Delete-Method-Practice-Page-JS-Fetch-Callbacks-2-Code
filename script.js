let userInputEl = document.getElementById("userInput");
let sendDeleteRequestBtnEl = document.getElementById("sendDeleteRequestBtn");
let requestStatusEl = document.getElementById("requestStatus");
let httpResponseEl = document.getElementById("httpResponse");
let loadingEl = document.getElementById("loading");

function sendDeleteHttpRequest() {
    let userInputVal = userInputEl.value;
    let requestUrl = "https://gorest.co.in/public-api/users" + userInputVal;
    let options = {
        method: "DELETE",
        header: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer a2decece90fcc11c9081b988d9bdfa8dfac91dc65166a9e992347996d3a56782",
        }
    };

    loadingEl.classList.remove("d-none");
    requestStatusEl.classList.add("d-none");

    fetch(requestUrl, options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            loadingEl.classList.add("d-none");
            requestStatusEl.classList.remove("d-none");

            let requestStatus = jsonData.code;
            let httpResponse = JSON.stringify(jsonData);
            httpResponseEl.textContent = httpResponse;
            requestStatusEl.textContent = requestStatus;
        });

}
sendDeleteRequestBtnEl.addEventListener("click", sendDeleteHttpRequest);
// Saat website dibuka
window.onload = function(){

    const savedName = localStorage.getItem("profileName");
    const savedAbout = localStorage.getItem("profileAbout");

    if(savedName){
        document.getElementById("displayName").innerText = savedName;
        document.getElementById("nameInput").value = savedName;
    }

    if(savedAbout){
        document.getElementById("displayAbout").innerText = savedAbout;
        document.getElementById("aboutInput").value = savedAbout;
    }

}

// Simpan data ke Local Storage
function saveProfile(){

    const name = document.getElementById("nameInput").value;
    const about = document.getElementById("aboutInput").value;

    localStorage.setItem("profileName", name);
    localStorage.setItem("profileAbout", about);

    document.getElementById("displayName").innerText = name;
    document.getElementById("displayAbout").innerText = about;

    alert("Profile saved successfully!");
}
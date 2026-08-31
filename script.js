let image = document.getElementById("proImg")
let fullname = document.getElementById("fullName")
async function GetData() {
    try{
        let url = "https://reqres.in/api/users"

        const res = await fetch(url)

        if(!res.ok){
            throw new Error("responsive failed");
        }

        const jsonData = await res.json()
        
        console.log(jsonData);
        
        let imageContainer = ' '
        let nameContainer = ' ' 

        for (let i = 0; i < jsonData.data.length; i++) {
            imageContainer += `<img src=${jsonData.data[i].avatar}>`
            nameContainer += `<span>${jsonData.data[i].first_name} ${jsonData.data[i].last_name}</span>`
        }
        image.innerHTML = imageContainer
        fullname.innerHTML = nameContainer

    }
    catch(error){
        console.log(error.message)
        
    };
    
}

GetData()
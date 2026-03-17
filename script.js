const inputBox = document.getElementById("inputBox")
const image = document.getElementById("image")
const user = document.getElementById("name")
const userName = document.getElementById("userName")
const bio = document.getElementById("bio")
const userLocation = document.getElementById("location")
const repoNumber = document.getElementById("repo-no")
const followers = document.getElementById("followers")
const following = document.getElementById("following")
const errorMessage = document.getElementById("error-message")
const visitPage = document.getElementById("visit-page")


function getProfile(){
    
    fetch(`https://api.github.com/users/${inputBox.value.toLowerCase()}`)
    .then(res => res.json())
    .then(data => {
        // inputBox.value = ""

        if(inputBox.value === ""){
            errorMessage.textContent = "Input box cannot be empty"
        }else if(data.message === "Not Found"){
            errorMessage.textContent = "Sorry!! Could not find profile"
        } else {
        image.src = data.avatar_url
        user.textContent = ` ${data.name}`
        userName.textContent = `${data.login}`
        bio.textContent = ` ${data.bio}`
        userLocation.textContent = ` ${data.location}`
        repoNumber.textContent = ` ${data.public_repos} `
        followers.textContent = ` ${data.followers} `
        following.textContent = ` ${data.following}`
        visitPage.href = data.html_url
        document.getElementById("profile").style.display = "block"
        }
    })
}

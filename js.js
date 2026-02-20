function showFilter(){
    const filter = document.getElementById("filterContent");
    const form = document.getElementById("newContent");

    filter.style.display = filter.style.display === "block" ? "none" : "block";
    form.style.display = "none";
}

function filterArticles(){
    const showOpinion = document.getElementById("opinionCheckbox").checked;
    const showRecipe = document.getElementById("recipeCheckbox").checked;
    const showUpdate = document.getElementById("updateCheckbox").checked;

    const articles = document.querySelectorAll("#articleList article");

    articles.forEach(article =>{
        if (
            (article.classList.contains("opinion") && !showOpinion) ||
            (article.classList.contains("recipe") && !showRecipe) ||
            (article.classList.contains("update") && !showUpdate)
        ) {
            article.style.display = "none";
        } else {
            article.style.display = "block";
        }
    });
}

function showAddNew(){
    const filter = document.getElementById("filterContent");
    const form = document.getElementById("newContent");

    form.style.display = form.style.display === "flex" ? "none" : "flex";
    filter.style.display = "none";
}

function addNewArticle(){
    const title = document.getElementById("inputHeader").value.trim();
    const text = document.getElementById("inputArticle").value.trim();

    let type = "";
    if (document.getElementById("opinionRadio").checked) type = "opinion";
    if (document.getElementById("recipeRadio").checked) type = "recipe";
    if (document.getElementById("lifeRadio").checked) type = "update";

    if (!title || !text || !type){
        alert("Please complete all fields.");
        return;
    }

    const article = document.createElement("article");
    article.className = type;

    article.innerHTML = `
        <span class="marker">${type.charAt(0).toUpperCase() + type.slice(1)}</span>
        <h2>${title}</h2>
        <p>${text}</p>
        <p><a href="moreDetails.html">Read more...</a></p>
    `;

    document.getElementById("articleList").prepend(article);

    document.getElementById("newContent").reset();
    document.getElementById("newContent").style.display = "none";
}


let bookname=document.getElementById("bookname")
let site=document.getElementById("booklink")
let search=document.getElementById("search")
let addbtn=document.getElementById("add")
let tbody=document.getElementById("tbody")
let n;
addbtn.innerText="add"
let books= JSON.parse(localStorage.getItem("list")) || [];


addbtn.onclick=function(){
    if(addbtn.innerText==="add"){
        adding();
    

    }else{
        books[n]={
            name:bookname.value,
            url:site.value
        };
        localStorage.setItem("list",JSON.stringify(books));
        addbtn.innerText="add";
    }

        clear();
        show();
}


function adding(){
    let book={
        name:bookname.value,
        url:site.value
    }
    books.push(book)
    localStorage.setItem("list",JSON.stringify(books))
}

function clear(){
    let inputs=document.getElementsByClassName("form-control")
    for(let i=0;i<inputs.length; i++){
        inputs[i].value=""
    }
}

function show(){
    let table=""
    for(let i=0;i<books.length; i++){
        table+=
        `<tr>
        <td class="">${books[i].name}</td>
        <td><a href="${books[i].url}" class="btn btn-primary" target="_blank">visit</a></td>
        <td><button class="btn btn-warning " onclick=update("${i}")>update</button></td>
        <td><button class="btn btn-danger" onclick=Delete("${i}")>delete</button></td>
    </tr>`
    }
    tbody.innerHTML=table;
}

function Delete(i){
    books.splice(i,1);
    localStorage.setItem("list",JSON.stringify(books))
    show();
}

function update(i){
    n=i
    bookname.value=books[i].name;
    site.value=books[i].url
    addbtn.innerText="update"

}

function searchdata(){
    let table=""
    for(let i=0;i<books.length;i++){
        if(books[i].name.toLowerCase().includes(search.value.toLowerCase())){
            table+=`<tr>
        <td class="">${books[i].name}</td>
        <td><a href="${books[i].url}" class="btn btn-primary" target="_blank">visit</a></td>
        <td><button class="btn btn-warning " onclick=update("${i}")>update</button></td>
        <td><button class="btn btn-danger" onclick=Delete("${i}")>delete</button></td>
    </tr>`
        }

    }
    tbody.innerHTML=table;
}


search.onkeyup=function(){
    searchdata()
}


show()
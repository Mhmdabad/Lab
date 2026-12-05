function checkNumber(x){
    return new Promise((resolve,reject)=>{
        if(x>0)
        {
            resolve("you entered a positive number")
        }
        else{
            reject("you entered a negative number")
        }
    })
}

checkNumber(-22)
.then((Result)=>{
    console.log(Result)
})
.catch((error)=>{
    console.log(error)
})

function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("User data"), 2000);
    });
}

function getPosts() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Posts data"), 3000);
    });
}

Promise.all([getUser(), getPosts()])
    .then((results) => {
        console.log(results);
    })
    .catch((error) => {
        console.log(error);
    });



const x=Promise.reject("reject!!!")
x.catch((error)=>{
    console.log(error)
})    

const z=Promise.resolve("resolve!!!")
z.then((message)=>{
    console.log(message)
}).catch((err)=>{
    console.log(err)
})  
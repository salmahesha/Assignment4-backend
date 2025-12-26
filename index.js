const express = require("express");
const server = express();
const fs = require("fs");
const path = require("path");
const port = 3000;
const fileName = path.resolve("./users.json");
const readFile = fs.readFileSync(fileName, { encoding: "utf-8" });
let users = JSON.parse(readFile);

server.use(express.json());
//#region Q1
server.post("/user", (req, res) => {
    const userEmail = req.body;
    let userId = users.length > 0 ? users[users.length - 1].id +1 : 1;
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === userEmail.email) {
            return res.status(409).json({
                message: "Email already exists!!"
            });
        }
    }
    userEmail.id = userId;
    users.push(userEmail);
    console.log(users);
    fs.writeFileSync(fileName, JSON.stringify(users), "utf-8");

    return res.status(201).json({
        message: "User Added Successfully"
    });
});
//#endregion Q1
//#region Q2
server.patch("/user/:id", (req, res, next) => {
    let userId = req.params.id;
    for (let i = 0; i < users.length; i++) {
        if (userId == users[i].id) {
            users[i].age = req.body.age;
            fs.writeFileSync(fileName, JSON.stringify(users), "utf-8");
            console.log(users);
            return res.json({ "message": "Age Updated Successfully." });
        }
    }
    return res.status(404).json({ "message": "User ID not Found!" });
})
//#endregion Q2
//#region Q3
    server.delete("/user{/:id}" , (req , res , next)=>{
const user_id = req.body?.id || req.params?.id;
       const idx = users.findIndex((val)=>{
        return val.id == user_id;
       });
       if(idx != -1){
               users.splice(idx , 1);
               fs.writeFileSync(fileName , JSON.stringify(users));
               return res.json({"message" : "User deleted Successfully."});

       }
            // if(user_id == users[i].id){
            // }
        //     else if(req.body.id && req.body.id == user_id){
        //         users.splice(i , 1);
        //         fs.writeFileSync(fileName , JSON.stringify(users));
        //         return res.json({"message" : "User deleted Successfully."});
            
            
        // }
        return res.json({"message" : "User id not found!!"});
    });
//#endregion Q3
//#region Q4
server.get("/user/getByName" , (req , res , next)=>{
    let userName = req.query.name;
    const idx = users.findIndex((val)=>{
        return userName == val.name;
    });
    if(idx!=-1){
        return res.json(users[idx]);
    }
    return res.status(404).json({"message" : "User Name Not Found!!"});
})
//#endregion Q4
//#region Q5
server.get("{/user}" , (req , res , next)=>{
    return res.json(users);
})
//#endregion Q5
//#region Q6
server.get("/user/filter" , (req , res)=>{
    let minAge = req.query.minAge;
    let usersFiltered = users.filter((val)=>{
        return val.age > minAge
    });
    if(usersFiltered.length > 0){
        console.log(usersFiltered);
        return res.json(usersFiltered);
    }
    return res.status(404).json({"message" : "no user found"})
})
//#endregion Q6
//#region Q7
server.get("/user/:id" , (req , res)=>{
    const user_id = req.params.id;
    const idx = users.findIndex((val)=>{
        return val.id == user_id;
    });
    if(idx!=-1){
        return res.json(users[idx]);
    }
    return res.status(404).json({"message" : "User not found"});
})
//#endregion Q7

server.listen(port, () => {
    console.log(`server running on port:: ${port}`);

})
server.all("/*d", (req, res) => {
    return res.json("Not found").status(404);
});
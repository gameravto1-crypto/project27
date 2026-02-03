   //challenge1
let json='{"id": 1, "product": "Laptop", "price": 1200}';
let parse=JSON.parse(json);
parse.discount=20;

let json2=JSON.stringify(parse);
console.log(json2);


//challenge2
let userProfile={name:"mathew",lastName:"smith",age:89};
let userProfile1=JSON.stringify(userProfile);
console.log(userProfile1.age);

//davaleba 1
//    {
//        "name": "Tbilisi",
//        "main": {
//        "temp": 18,
//            "humidity": 60
//    },
//        "weather": [
//        {
//            "main": "Clouds",
//            "description": "broken clouds"
//        }
//    ],
//        "wind": {
//        "speed": 4.5
//    }
//    }
//

   //davaleba2
   let user = {
       username: "avto123",
       email: "avto@gmail.com",
       password: "123456",
       age: 15
   };

   let jsonUser = JSON.stringify(user, ["email", "username"]);
   console.log(jsonUser);
   // dvalaba 1


   let myLibrary = {
       owner: "Avto Kupradze",
       books: [
           {
               title: "Harry Potter",
               author: "J.K. Rowling",
               isRead: true
           },
           {
               title: "The Hobbit",
               author: "J.R.R. Tolkien",
               isRead: false
           },
           {
               title: "Clean Code",
               author: "Robert C. Martin",
               isRead: false
           }
       ],
       address: {
           city: "Tbilisi",
           street: "Rustaveli"
       }
   };

   let jsonString = JSON.stringify(myLibrary);
   console.log(jsonString);
   console.log(jsonString.length);

   //davaleba2



   let serverResponse = '{"status": "success", "data": {"count": 2, "users": [{"id": 1, "name": "dato"}, {"id": 2, "name": "luka"}]}}';
   let obj = JSON.parse(serverResponse);
   console.log(obj.data.users);
   obj.data.users.push({
       id: 3,
       name: "Avto"
   });

   obj.data.count = obj.data.users.length;
   let updatedJson = JSON.stringify(obj);
   console.log(updatedJson);

   //davaleba3
   let badJson = '{"name": nika}';
   try {
       let obj = JSON.parse(badJson);
       console.log(obj);
   } catch (error) {
       console.log("ERROR!");
       console.log(error.message);
   }



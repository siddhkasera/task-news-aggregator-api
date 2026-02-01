
const users = [];


class User{


    constructor(name, email, password, preferences){
        this.id = users.length+1;
        this.name = name;
        this.email = email;
        this.password = password;
        this.preferences = preferences || [];
    }

   static findByEmail(email){
    return users.find(user => user.email === email);
   }

   static findById(userId){
    return users.find(user => user.id === userId);
   }


   static create(userData){

    const user = new User(userData.name, userData.email, userData.password, userData.preferences);
    users.push(user);
    return user;
   }

   static updatePreferences(userId, preferences){
    const user = users.find(u => u.id === userId);
    if(user){
        user.preferences = preferences;
        return user;
    }
    return null;
   }

   static getAll(){
    return users;
   }
}

module.exports = User;
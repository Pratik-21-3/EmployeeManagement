const mongoose=require('mongoose');
const bcrypt=require('bcrypt');

const UserSchema=new mongoose.Schema({
    username:{type:String,required:true,unique:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
});

//hash password before saving user
UserSchema.pre('save',async function(){
    if(!this.isModified('password'))return;
    this.password=await bcrypt.hash(this.password,10);
});

//compare password
UserSchema.methods.comparePassword=async function(candidate){
    return await bcrypt.compare(candidate,this.password);

}
module.exports=mongoose.model('User',UserSchema);
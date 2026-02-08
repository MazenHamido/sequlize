import {UserModel} from '../../DB/models/index.js';

export const signup=async(inputs)=>

    {
const {name,email,password,role }=inputs;


const checkEmail=await UserModel.findOne({where:{email}});
if(checkEmail){
    throw new Error("Email already exists",{cause:{status:409}});
}

const result=await UserModel.create({name,email,password,role});
return result;

    }


export const updateUser=async(userid,inputs)=>

  {
 const {name,email,password,role }=inputs;

 const updatedUser= await UserModel.upsert({name,email,password,role},{where:{id:userid},validate:false});

    return updatedUser;

  } 

  export const getUserByEmail= async(email)=>
    {
 const result=await UserModel.findOne({where:{email}});
 if(!result){
    throw new Error("User not found",{cause:{status:404}});
 }
 return result;

    }

    export const getUserById= async(userid)=>
    {
 const result=await UserModel.findOne({where:{id:userid},attributes:{exclude:['role']}});
    if(!result){ 
        throw new Error("User not found",{cause:{status:404}});
    }
    return result;
}
export const isFound= async(id)=>
    {
 const result=await UserModel.findOne({where:{id}});
    if(result){
        return true;
    }
    return false;
}
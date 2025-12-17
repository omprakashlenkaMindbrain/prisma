const prisma = require("../DB/db.config.js");

const CreateUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const findUser = await prisma.user.findUnique({
      where: { email: email },
    });

    if (findUser) {
      return res.status(400).json({ status: 400, message: "User already exists" })
    }

    const newUser = await prisma.user.create({ data: { name, email, password }});

    return res.status(201).json({ status: 201, data: newUser, message: "User created..." });
  } catch (error) {
    return res.status(500).json({ status: 500, message: error.message });
  }
};


//get userall
const getUser=async(req, res)=>{
  try{
    const getdata=await prisma.user.findMany({
      include:{
        profile:{
          select:{
            bio:true
          }
        }
      }
    });


    return res.json({status:200, data:getdata, message:"user fetched..."});
  }catch(err){
    return res.json({
      status:500,
      message:"internal server error"
    })
  }
}


//update the user
const updateUser=async(req, res)=>{
  try{
    const {email, bio}=req.body;

    const user=await prisma.user.findUnique({
      where : {email},
      include:{profile:true},
    });

    if(!user){
      return res.json({status:404, message:"user not found..."});
    }

    let profile;
    if(user.profile){
      profile=await prisma.profile.update({
        where:{userId:user.id},
        data:{bio}
      })
    }else{
      //create bio
      profile=await prisma.profile.create({
        data:{
          bio,
          user:{
            connect:{id:user.id},
          }
        }
      })
    }

    return res.json({status:200, data:profile, message:"bio updated..."});
  }catch(err){
    return res.json({ status:500, message:"internal server error" });
  }
}


//delete the user
const deleteUser=async(req, res)=>{
  try{
    const {id}=req.params;
    const checkUser=await prisma.user.findUnique({
      where : { id : Number(id)}
    });

    if(!checkUser){
      return res.json({ status:404, message: "user not found..."});
    }

    const deletUserByid=await prisma.user.delete({
      where : {id:Number(id)},
    });

    return res.json({ status:200, data:deletUserByid, message:"user deleted successfull..."});
  }catch(err){
    return res.json({ status:500, message:"internal server error"})
  }
}



module.exports = { CreateUser, getUser, updateUser, deleteUser };

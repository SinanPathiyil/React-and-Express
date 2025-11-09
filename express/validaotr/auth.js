

authValidator = {
    authvalidator(name, password, confirmpass){
         

            if (!name){
                return({success:false, message:"name not found"})
            }

            if (password == confirmpass){
                return({success:true,message:"Sccess login"})
            }
            else{
                return({success:false, message:"pass mIsmatch"})
            }
            
    }
}
module.exports = authValidator
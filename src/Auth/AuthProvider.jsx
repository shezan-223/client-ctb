import React, { useEffect, useState } from 'react';
import AuthContext from './Authcontext';

const AuthProvider = ({children}) => {

    const [user,setuser]=useState(null)
    const [loading,setLoading]=useState(true)

const registerUser =async (email, password)=>{

try{
    result =await createUserWithEmailAndPassword(email,password,auth)
    return result.user
    console.log(result.user);
    
    }catch(error){
        console.error(error.code,error.messsage);
        
    }


}




useEffect(()=>{
    const unsubscribe =onAuthStateChanged(auth,(currentUser)=>{
        setUser(currentUser);
    })
    return ()=>unsubscribe()
},[])


const authInfo ={
    user,
    loading ,
    registerUser
}



    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
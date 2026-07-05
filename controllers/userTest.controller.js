
let users=[{id:1,nom:"ikram",email:"ikram@gmlail.com",country:"algerie",salaire:60000}]


// utiliser get pour (lire des donnees ou demander des donner au serveur sans envoie req) 
/*recuprer l utilisateur qui contient l id que 
l utilisateur envoi au serveur et serveur reponse par l utilisateur qui contient l id envoyer*/
export const getUsers=(req,res)=>{
    try{
    const id=parseInt(req.params.id)
    const user=users.find(user=>user.id===id)
    if (!user) {
        return res.status(404).json({ message: "Utilisateur non trouvé !" });
    }
    res.status(200).json({message:"l'id chercher est:",user:user})}
    catch(error){
   console.log("error",error.message)
   return res.status(500).json({message:"serveur error",error:error.message})
    }
}
//recuperer l utilisatateur qui a tel nom
export const findUser=(req,res)=>{
    const{nom}=req.query
    if (nom) {
        let filtredusers=users.find(user=>{
            user.nom.includes(nom)
        })
        return res.status(200).json({message:"success",data:filtredusers})
    }
    res.status(200).json({message:"Voici les users",users:users})}





    
//post est utiliser pour envoyer des donner pour cree quelque chose dans cet exemple
//  l utilisateur envoie un objet d user le serveur il l ajoute dans le tableux des users
export const createUser=(req,res)=>{
    //On récupère les données envoyées par l’utilisateur.
    const{nom,email,country,salaire}=req.body
     if (!nom || !email || !country || salaire===null || salaire===undefined) {
      return   res.status(400).json({error:"Fullname, email,country,salaire are require"})
     }
     if (typeof salaire !=="number"|| salaire<0) {
        return res.status(400).json({error:"salaire doit etre un nombre"})
     }
     const newUser={
        id:users.length+1,
        nom:nom,
        email:email,
        country:country,
        salaire:salaire
     }
     users.push(newUser)
    res.status(201).json({message:"users addes succefully",user:newUser})}



//delete utiliser pour suppression des donner
export const deletUser=(req,res)=>{
const id=parseInt(req.params.id)
const index=users.findIndex((user)=>user.id===id)
if (index===-1) {
   return  res.status(404).json({error:"user not found"})
}
users.splice(index,1)
return res.status(201).json({message:"user deleted seccefully"})
}


//put pour modifier plusieur champs 
export const editputUser=(req,res)=>{
    const id=parseInt(req.params.id)
    const{nom,email,country}=req.body
   
/* const index=users.findIndex((user)=>user.id===id)
const user=users[index]
console.log('user',user)*/


 let user=users.find(user=>user.id===id)
if (!user) {
   return  res.status(404).json({error:"user not found"})
}

//user={...user,...req.body} on peut l utiliser mais on peut aussi modifier des elements qu on pas l acces(deconseiller)
  if (nom) {
        user.nom=nom

    }
    if (email) {
        user.email=email
        
    }
    if (country) {
        user.country=country
        
    }
    return res.status(201).json({user:user})
}



//pour modifier un seul champs
export const editpatchUser=(req,res)=>{
const id=parseInt(req.params.id)
const{salaire}=req.body
    
    let user=users.find(user=>user.id===id)
if (!user) {
   return  res.status(404).json({error:"user not found"})
}
if (salaire===undefined || salaire===null) {
   return res.status(400).json({error:"salaire is require"})
}
if (typeof salaire!=="number" || salaire<0) {
    return  res.status(400).json({error:"salaire doit etre un nombre"})

}
if (salaire) {
    user.salaire=salaire
}

return res.status(201).json({user:user})
}
function hello(name){
    return `bonjour ${name}`
}
function add(a,b,hellocallback){
    hellocallback()
    return a+b
}
module.exports={add,hello}

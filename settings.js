const fs = require('fs')
const chalk = require('chalk')

//Settings
global.owner = "8833331651"
global.ownername = "GyzenLyora"
global.namabot = "Vortunix Ban Group"
global.versisc = "1.0"
global.simbol = "ネ"
global.zz = "`"
global.linkgc = ""
global.idGc = "@g.us"
global.linkSaluran = ""
global.idSaluran = "120363424218795720@newsletter"
global.namaSaluran = "Asupan Video Viral"

// >~~~~~~~~ Setting Message ~~~~~~~~~< //
global.msg = {
wait: "Memproses . . .", 
owner: "Fitur ini khusus untuk owner!", 
premium: "Fitur ini khusus murban GB @GyzenLyora!", 
group: "Fitur ini untuk dalam grup!", 
admin: "Fitur ini untuk admin grup!", 
botadmin: "Fitur ini hanya untuk bot menjadi admin"
}
//Thumbnail
global.imgthumb = "https://files.catbox.moe/tqql71.jpg"
let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(chalk.redBright(`Update ${__filename}`))
delete require.cache[file]
require(file)
})
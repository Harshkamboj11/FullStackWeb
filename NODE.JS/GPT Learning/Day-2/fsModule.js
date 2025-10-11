const fs =  require('fs').promises

async function write() {
    await fs.writeFile('demo.txt',"Hello, This is a dummy file to check the async function.")
}

write().catch((err) => console.log(err))
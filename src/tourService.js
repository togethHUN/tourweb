
const url= 'http://localhost:8000/api/tours'

async function getTours() {
    console.log("Start...")
    const response = await fetch(url)
    const result = await response.json()
    return result
}


export { getTours }
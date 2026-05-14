import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'
import { getTours } from './tourService.js'


const doc = {
    tourBody: document.querySelector('#tourBody')
}


const tourList = await getTours()
console.log(tourList)


var rows = ''

tourList.forEach(tour => {
    var row = `
        <tr>
            <td>${tour.id}</td>
            <td>${tour.title}</td>
            <td>${tour.location}</td>
            <td>${tour.difficulty}</td>
            <td>${tour.price}</td>
        </tr>
    `
    rows += row
})
doc.tourBody.innerHTML = rows
const http = require('http')
const url = require('url')
const fs = require('fs')

let compatibilityData = {}

const nakshatras = [
  { id: 0, name: 'Ashwini' },
  { id: 1, name: 'Bharani' },
  { id: '2-0', name: 'Krithika - 1st Pada' },
  { id: '2-1', name: 'Krithika - 2nd Pada' },
  { id: '2-2', name: 'Krithika - 3rd Pada' },
  { id: '2-3', name: 'Krithika - 4th Pada' },
  { id: 3, name: 'Rohini' },
  { id: '4-0', name: 'Mrigashirsha - 1st Pada' },
  { id: '4-1', name: 'Mrigashirsha - 2nd Pada' },
  { id: '4-2', name: 'Mrigashirsha - 3rd Pada' },
  { id: '4-3', name: 'Mrigashirsha - 4th Pada' },
  { id: 5, name: 'Aardhra' },
  { id: '6-0', name: 'Punarvasu - 1st Pada' },
  { id: '6-1', name: 'Punarvasu - 2nd Pada' },
  { id: '6-2', name: 'Punarvasu - 3rd Pada' },
  { id: '6-3', name: 'Punarvasu - 4th Pada' },
  { id: 7, name: 'Pushya' },
  { id: 8, name: 'Ashlesha' },
  { id: 9, name: 'Magha' },
  { id: 10, name: 'Purva Phalguni' },
  { id: '11-0', name: 'Uttara Phalguni - 1st Pada' },
  { id: '11-1', name: 'Uttara Phalguni - 2nd Pada' },
  { id: '11-2', name: 'Uttara Phalguni - 3rd Pada' },
  { id: '11-3', name: 'Uttara Phalguni - 4th Pada' },
  { id: 12, name: 'Hastha' },
  { id: '13-0', name: 'Chitra - 1st Pada' },
  { id: '13-1', name: 'Chitra - 2nd Pada' },
  { id: '13-2', name: 'Chitra - 3rd Pada' },
  { id: '13-3', name: 'Chitra - 4th Pada' },
  { id: 14, name: 'Swati' },
  { id: '15-0', name: 'Vishaka - 1st Pada' },
  { id: '15-1', name: 'Vishaka - 2nd Pada' },
  { id: '15-2', name: 'Vishaka - 3rd Pada' },
  { id: '15-3', name: 'Vishaka - 4th Pada' },
  { id: 16, name: 'Anuradha' },
  { id: 17, name: 'Jyeshta' },
  { id: 18, name: 'Moola' },
  { id: 19, name: 'Purva Ashadha' },
  { id: '20-0', name: 'Uttara Ashadha - 1st Pada' },
  { id: '20-1', name: 'Uttara Ashadha - 2nd Pada' },
  { id: '20-2', name: 'Uttara Ashadha - 3rd Pada' },
  { id: '20-3', name: 'Uttara Ashadha - 4th Pada' },
  { id: 21, name: 'Shravana' },
  { id: '22-0', name: 'Dhanista - 1st Pada' },
  { id: '22-1', name: 'Dhanista - 2nd Pada' },
  { id: '22-2', name: 'Dhanista - 3rd Pada' },
  { id: '22-3', name: 'Dhanista - 4th Pada' },
  { id: 23, name: 'Shathabhisha' },
  { id: '24-0', name: 'Purva Bhadrapad - 1st Pada' },
  { id: '24-1', name: 'Purva Bhadrapad - 2nd Pada' },
  { id: '24-2', name: 'Purva Bhadrapad - 3rd Pada' },
  { id: '24-3', name: 'Purva Bhadrapad - 4th Pada' },
  { id: 25, name: 'Uttara Bhadrapada' },
  { id: 26, name: 'Revathi' }
]

try {
  compatibilityData = JSON.parse(fs.readFileSync('compatibility-data.json', 'utf8'))
  console.log('Loaded compatibility data from JSON (2916 entries)')
} catch (err) {
  console.error('Failed to load compatibility data:', err.message)
  process.exit(1)
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true)
  
  if (parsedUrl.pathname === '/') {
    res.writeHead(200, { 'content-type': 'text/html' })
    res.write(`
      <html>
      <head>
        <style>
          body { font-family: Arial; padding: 20px; }
          select { padding: 10px; font-size: 16px; }
          button { padding: 10px 20px; font-size: 16px; cursor: pointer; }
        </style>
      </head>
      <body>
        <h1>Nakshatra Compatibility Finder</h1>
        <form method="GET" action="/compatibility">
          <label for="boy_star">Select Boy's Star:</label>
          <select name="boy_star" id="boy_star">
            ${nakshatras.map(n => `<option value="${n.id}">${n.name}</option>`).join('')}
          </select>
          <button type="submit">Find Matches</button>
        </form>
      </body>
      </html>
    `)
    res.end()
  } else if (parsedUrl.pathname === '/compatibility') {
    const boyStarId = parsedUrl.query.boy_star
    const boyNakshatra = nakshatras.find(n => n.id == boyStarId)
    
    res.writeHead(200, { 'content-type': 'text/html' })
    res.write(`
      <html>
      <head>
        <style>
          body { font-family: Arial; padding: 20px; }
          .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; padding: 20px; }
          .box { border: 2px solid; border-radius: 8px; padding: 15px; text-align: center; background: #f9f9f9; }
          h3 { margin: 0 0 10px 0; }
          .score { font-size: 24px; font-weight: bold; cursor: pointer; }
          .back-link { display: inline-block; margin-bottom: 20px; padding: 10px 15px; background: #007bff; color: white; text-decoration: none; border-radius: 5px; }
          .back-link:hover { background: #0056b3; }
          .modal { display: none; position: fixed; z-index: 1000; left: 0; top: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.6); }
          .modal.show { display: flex; align-items: center; justify-content: center; }
          .modal-content { background-color: white; padding: 30px; border-radius: 8px; width: 90%; max-width: 900px; max-height: 80vh; overflow-y: auto; box-shadow: 0 4px 6px rgba(0,0,0,0.3); }
          .close-btn { float: right; font-size: 28px; font-weight: bold; cursor: pointer; color: #aaa; border: none; background: none; }
          .close-btn:hover { color: #000; }
          table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 14px; }
          th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
          th { background-color: #007bff; color: white; font-weight: bold; }
          tr:nth-child(even) { background-color: #f9f9f9; }
          tr:hover { background-color: #e8f4f8; }
        </style>
      </head>
      <body>
        <h1>Compatibility for ${boyNakshatra?.name || 'Unknown'}</h1>
        <a href="/" class="back-link">&larr; Back</a>
        <div class="grid">
    `)
    
    const results = nakshatras.map(girl => {
      const data = compatibilityData[String(boyStarId)]?.[String(girl.id)] || { score: 0, details: '' }
      return {
        girl,
        score: data.score,
        details: data.details,
        color: data.score >= 7 ? '#4CAF50' : data.score >= 5 ? '#FFC107' : '#F44336'
      }
    })
    
    results.forEach(({ girl, score, details, color }, idx) => {
      res.write(`
        <div class="box" style="border-color: ${color};">
          <h3 style="color: ${color};">${girl.name}</h3>
          <div class="score" style="color: ${color}; padding: 10px;" onclick="showModal(${idx})" data-title="${girl.name} - ${score}/10" data-details="${details.replace(/"/g, '&quot;')}">${score}/10</div>
        </div>
      `)
    })
    
    res.write(`
        </div>
        <div id="modal" class="modal">
          <div class="modal-content">
            <button class="close-btn" onclick="closeModal()">&times;</button>
            <h2 id="modalTitle"></h2>
            <div id="modalDetails"></div>
          </div>
        </div>
        <script>
          function showModal(idx) {
            const elem = document.querySelectorAll('.score')[idx];
            document.getElementById('modalTitle').textContent = elem.getAttribute('data-title');
            document.getElementById('modalDetails').innerHTML = elem.getAttribute('data-details');
            document.getElementById('modal').classList.add('show');
          }
          function closeModal() {
            document.getElementById('modal').classList.remove('show');
          }
        </script>
      </body>
      </html>
    `)
    res.end()
  } else {
    res.writeHead(404, { 'content-type': 'text/html' })
    res.write('<h1>404 Not Found</h1>')
    res.end()
  }
})

server.listen(process.env.PORT || 3000, () => console.log(`server running on ${server.address().port}`))

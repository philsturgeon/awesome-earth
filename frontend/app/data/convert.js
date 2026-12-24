// Convert the README.md file to JSON format
const fs = require('fs')
const path = require('path')

const readmePath = path.resolve(__dirname, '../../../README.md')
const linksPath = path.join(__dirname, 'links.js')
const data = fs.readFileSync(readmePath, 'utf8')
const jsonOutput = processTextToJSON(data)

if (!jsonOutput.some((category) => category.links.length > 0)) {
  throw new Error(`No links found in ${readmePath}`)
}

fs.writeFileSync(
  linksPath,
  `export const links = ${JSON.stringify(jsonOutput, null, 2)};`
)
console.log('File has been saved as links.js')

function processTextToJSON(textData) {
  // Split sections and remove the first entries
  const sections = textData.split('##').slice(2)

  const result = sections
    .filter((section) => {
      const categoryName = section.trim().split('\n')[0]
      return categoryName !== 'Contributing' && categoryName !== 'License'
    })
    .map((section) => {
      const lines = section.split('\n').filter((line) => line.trim())
      const categoryName = lines[0].trim()
      const links = lines
        .slice(1)
        .map((line) => {
          const match = line.match(/- \[(.*?)\]\((.*?)\) - (.*)/)
          if (match) {
            return {
              name: match[1],
              url: match[2],
              description: match[3].replace('<!-- links:end -->', '').trim()
            }
          }
          return null
        })
        .filter((link) => link !== null)

      return {
        name: categoryName,
        links
      }
    })

  return result
}

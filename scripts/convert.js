const fs = require('fs')
const path = require('path')

function processTextToJSON(textData) {
  const categories = []
  let currentCategory = null

  for (const line of textData.split(/\r?\n/)) {
    const heading = line.match(/^##\s+(.+?)\s*$/)
    if (heading) {
      const categoryName = heading[1].replace(/<!--.*?-->/g, '').trim()
      currentCategory = null

      if (categoryName !== 'Contents' && categoryName !== 'Contributing' && categoryName !== 'License') {
        currentCategory = { name: categoryName, links: [] }
        categories.push(currentCategory)
      }

      continue
    }

    if (!currentCategory) continue

    const match = line.match(/- \[(.*?)\]\((.*?)\) - (.*)/)
    if (match) {
      currentCategory.links.push({
        name: match[1],
        url: match[2],
        description: match[3].replace('<!-- links:end -->', '').trim()
      })
    }
  }

  return categories
}

if (require.main === module) {
  const readmePath = path.resolve(__dirname, '../README.md')
  const linksPath = path.join(__dirname, '../src/data/links.js')
  const jsonOutput = processTextToJSON(fs.readFileSync(readmePath, 'utf8'))

  if (!jsonOutput.some((category) => category.links.length > 0)) {
    throw new Error(`No links found in ${readmePath}`)
  }

  fs.mkdirSync(path.dirname(linksPath), { recursive: true })
  fs.writeFileSync(
    linksPath,
    `export const links = ${JSON.stringify(jsonOutput, null, 2)};`
  )
  console.log('File has been saved as src/data/links.js')
}

module.exports = { processTextToJSON }

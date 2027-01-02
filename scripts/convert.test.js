const assert = require('node:assert/strict')
const test = require('node:test')
const { processTextToJSON } = require('./convert')

test('keeps heading markers in descriptions from starting new categories', () => {
  const markdown = `## Contents

## Energy
- [Example](https://example.com) - Supports ## heading syntax and ### nested headings.
## Contributing
Contribution instructions.
## License
License details.
`

  assert.deepEqual(processTextToJSON(markdown), [
    {
      name: 'Energy',
      links: [
        {
          name: 'Example',
          url: 'https://example.com',
          description: 'Supports ## heading syntax and ### nested headings.'
        }
      ]
    }
  ])
})

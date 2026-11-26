const path = require('path')

// Create a slug field on each MarkdownRemark node derived from the filename
exports.onCreateNode = ({ node, actions }) => {
  const { createNodeField } = actions

  if (node.internal.type === 'MarkdownRemark') {
    const slug = node.fileAbsolutePath
      .split('/')
      .pop()
      .replace('.md', '')

    createNodeField({
      node,
      name: 'slug',
      value: slug,
    })
  }
}

// Programmatically create a page for each post
exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions

  const result = await graphql(`
    query {
      allMarkdownRemark {
        nodes {
          id
          fields {
            slug
          }
        }
      }
    }
  `)

  if (result.errors) {
    reporter.panicOnBuild('Error querying posts in gatsby-node.js', result.errors)
    return
  }

  const template = path.resolve('./src/templates/blog-post.js')

  result.data.allMarkdownRemark.nodes.forEach(node => {
    createPage({
      path: `/blog/${node.fields.slug}/`,
      component: template,
      context: { id: node.id },
    })
  })
}

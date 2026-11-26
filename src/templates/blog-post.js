import React from 'react'
import { graphql, Link } from 'gatsby'
import Layout from '../components/Layout/Layout'
import * as styles from './blog-post.module.css'

const BlogPostTemplate = ({ data }) => {
  const { html, frontmatter } = data.markdownRemark

  return (
    <Layout>
      <article className={styles.article}>
        <Link to="/blog" className={styles.back}>← Back to Blog</Link>
        {frontmatter.featuredImage && (
          <img
            src={frontmatter.featuredImage}
            alt={frontmatter.title}
            className={styles.featuredImage}
          />
        )}
        <header className={styles.header}>
          <h1 className={styles.title}>{frontmatter.title}</h1>
          <time className={styles.date}>{frontmatter.date}</time>
        </header>
        <div
          className={styles.body}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
    </Layout>
  )
}

export const query = graphql`
  query($id: String!) {
    markdownRemark(id: { eq: $id }) {
      html
      frontmatter {
        title
        date(formatString: "MMMM DD, YYYY")
        featuredImage
      }
    }
  }
`

export default BlogPostTemplate

import React from 'react'
import { graphql } from 'gatsby'
import Layout from '../components/Layout/Layout'
import BlogCard from '../components/BlogCard/BlogCard'
import * as styles from './blog.module.css'

const BlogPage = ({ data }) => {
  const posts = data.allMarkdownRemark.nodes

  return (
    <Layout>
      <div className={styles.blogBg}>
        <section className={styles.header}>
          <h1>Blog</h1>
          <p className={styles.tagline}>
            Thoughts on SaaS, enterprise, and building for the future.
          </p>
        </section>
        <section className={styles.grid}>
          {posts.map(post => (
            <BlogCard
              key={post.fields.slug}
              title={post.frontmatter.title}
              date={post.frontmatter.date}
              excerpt={post.frontmatter.excerpt}
              slug={post.fields.slug}
            />
          ))}
        </section>
      </div>
    </Layout>
  )
}

export const query = graphql`
  query {
    allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
      nodes {
        fields {
          slug
        }
        frontmatter {
          title
          date(formatString: "MMMM DD, YYYY")
          excerpt
        }
      }
    }
  }
`

export default BlogPage

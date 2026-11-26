import React from 'react'
import { Link } from 'gatsby'
import * as styles from './BlogCard.module.css'

const BlogCard = ({ title, date, excerpt, slug, ...rest }) => (
  <article className={styles.card} {...rest}>
    <time className={styles.date}>{date}</time>
    <h3 className={styles.title}>{title}</h3>
    <p className={styles.excerpt}>{excerpt}</p>
    <Link to={`/blog/${slug}/`} className={styles.link}>Read more</Link>
  </article>
)

export default BlogCard

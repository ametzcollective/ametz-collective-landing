module.exports = {
  siteMetadata: {
    title: 'Ametz Collective',
    description: 'The Art of Business Logic.',
    siteUrl: 'https://ametzcollective.com',
  },
  plugins: [
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'posts',
        path: `${__dirname}/content/posts`,
      },
    },
    'gatsby-transformer-remark',
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
  ],
}

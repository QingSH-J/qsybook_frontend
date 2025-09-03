export default {
    logo: <span>卿诗雨Book Documentation</span>,
    project: {
      link: 'https://github.com/your-username/qsynextjs'
    },
    docsRepositoryBase: 'https://github.com/your-username/qsynextjs/tree/main',
    useNextSeoProps() {
      return {
        titleTemplate: '%s – 卿诗雨Book'
      }
    },
    head: (
      <>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="卿诗雨Book Documentation" />
        <meta property="og:description" content="Documentation for 卿诗雨Book" />
      </>
    ),
    sidebar: {
      titleComponent({ title, type }) {
        if (type === 'separator') {
          return <span className="cursor-default">{title}</span>
        }
        return <>{title}</>
      },
      defaultMenuCollapseLevel: 1,
      toggleButton: true
    },
    footer: {
      text: (
        <span>
          {new Date().getFullYear()} ©{' '}
          <a href="https://nextra.site" target="_blank">
            卿诗雨Book
          </a>
          .
        </span>
      )
    },
    // Add search functionality
    search: {
      placeholder: 'Search documentation...'
    },
    // Add edit link
    editLink: {
      text: 'Edit this page on GitHub →'
    },
    // Add feedback link
    feedback: {
      content: 'Question? Give us feedback →',
      labels: 'feedback'
    },
    // Dark mode
    darkMode: true,
    // Navigation
    navigation: {
      prev: true,
      next: true
    }
  }
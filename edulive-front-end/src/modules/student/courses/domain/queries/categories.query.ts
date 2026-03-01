import { gql } from 'graphql-request'

export const CATEGORIES = gql`
  query {
    categories {
      icon
      id
      name
    }
  }
`

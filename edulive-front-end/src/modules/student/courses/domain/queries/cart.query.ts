import { gql } from 'graphql-request'

export const CART = gql`
  query {
    cart {
      courses {
        id
        name
        price
        cover
        rate
        type
        isAddedToCart
        isEnrolled
        author {
          id
          firstName
          lastName
          avatar
        }
        categories {
          id
          name
          icon
        }
      }
    }
  }
`

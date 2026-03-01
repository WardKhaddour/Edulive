import { gql } from 'graphql-request'

export const ADD_TO_CART = gql`
  mutation AddToCart($courseId: ID!) {
    addToCart(cart: { courseId: $courseId }) {
      id
    }
  }
`

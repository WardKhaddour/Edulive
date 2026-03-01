import { gql } from 'graphql-request'

export const REMOVE_FROM_CART = gql`
  mutation RemoveFromCart($courseId: ID!) {
    removeFromCart(cart: { courseId: $courseId }) {
      id
    }
  }
`

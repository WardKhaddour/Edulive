import { gql } from 'graphql-request'

export const BUY_CART = gql`
  mutation {
    buyCart {
      course {
        id
      }
    }
  }
`

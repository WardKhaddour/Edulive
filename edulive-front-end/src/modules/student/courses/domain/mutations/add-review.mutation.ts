import { gql } from 'graphql-request'

export const ADD_REVIEW = gql`
  mutation AddReview($courseId: ID!, $rating: Float!, $comment: String!) {
    addReview(
      review: { courseId: $courseId, comment: $comment, rating: $rating }
    ) {
      id
    }
  }
`

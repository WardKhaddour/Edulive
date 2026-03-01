import { gql } from 'graphql-request'

export const ALL_COURSES = gql`
  query AllCourses($categoryId: [ID!], $authorId: ID, $search: String) {
    allCourses(
      filter: { categories: $categoryId, author: $authorId, search: $search }
    ) {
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
`
